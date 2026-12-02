using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace VHEngineeringApp
{
    static class Program
    {
        private const int PreferredPort = 8095;
        private static string BaseDir;
        private static string DataDir;
        private static string ReportsDir;
        private static string ProfileDir;
        private static string DataFile;
        private static string RuntimeUrlFile;
        private static readonly object FileLock = new object();
        private static volatile bool Running = true;
        private static int ActivePort = PreferredPort;
        private static long DataVersion = DateTime.UtcNow.Ticks;

        [STAThread]
        static void Main()
        {
            BaseDir = AppDomain.CurrentDomain.BaseDirectory;
            DataDir = Path.Combine(BaseDir, "data");
            ReportsDir = Path.Combine(BaseDir, "Reports");
            ProfileDir = Path.Combine(BaseDir, "app-profile");
            DataFile = Path.Combine(DataDir, "vh-data.json");
            RuntimeUrlFile = Path.Combine(DataDir, ".runtime-url");

            Directory.CreateDirectory(DataDir);
            Directory.CreateDirectory(ReportsDir);
            Directory.CreateDirectory(ProfileDir);

            // If already running, open app window against existing server and exit
            string existingUrl = TryGetExistingRunningUrl();
            if (!string.IsNullOrEmpty(existingUrl))
            {
                LaunchAppWindow(existingUrl);
                return;
            }

            TcpListener listener = StartLanListener(out ActivePort);
            if (listener == null)
            {
                MessageBox.Show(
                    "Unable to start VH Engineering application server.",
                    "VH Engineering",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            string localUrl = string.Format("http://127.0.0.1:{0}/", ActivePort);
            File.WriteAllText(RuntimeUrlFile, localUrl, Encoding.UTF8);

            Thread serverThread = new Thread(() => AcceptLoop(listener));
            serverThread.IsBackground = true;
            serverThread.Start();

            try
            {
                Process appProc = LaunchAppWindow(localUrl);
                if (appProc != null)
                {
                    appProc.WaitForExit();
                }
                else
                {
                    MessageBox.Show(
                        "VH Engineering is running at:\n" + localUrl + "\n\nClick OK to stop the application server.",
                        "VH Engineering",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information
                    );
                }
            }
            finally
            {
                Running = false;
                try { listener.Stop(); } catch { }
                try { if (File.Exists(RuntimeUrlFile)) File.Delete(RuntimeUrlFile); } catch { }
            }
        }

        private static TcpListener StartLanListener(out int chosenPort)
        {
            for (int p = PreferredPort; p < PreferredPort + 20; p++)
            {
                try
                {
                    TcpListener tl = new TcpListener(IPAddress.Any, p);
                    tl.Start();
                    chosenPort = p;
                    return tl;
                }
                catch { }
            }
            try
            {
                TcpListener fallback = new TcpListener(IPAddress.Any, 0);
                fallback.Start();
                chosenPort = ((IPEndPoint)fallback.LocalEndpoint).Port;
                return fallback;
            }
            catch
            {
                chosenPort = 0;
                return null;
            }
        }

        private static string TryGetExistingRunningUrl()
        {
            try
            {
                if (!File.Exists(RuntimeUrlFile)) return null;
                string url = File.ReadAllText(RuntimeUrlFile, Encoding.UTF8).Trim();
                if (string.IsNullOrEmpty(url)) return null;

                HttpWebRequest req = (HttpWebRequest)WebRequest.Create(url + "api/health");
                req.Timeout = 800;
                using (HttpWebResponse res = (HttpWebResponse)req.GetResponse())
                {
                    if (res.StatusCode == HttpStatusCode.OK) return url;
                }
            }
            catch { }
            return null;
        }

        private static string FindBrowserExecutable(out bool isChromium)
        {
            string[] edgePaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), "Microsoft", "Edge", "Application", "msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Microsoft", "Edge", "Application", "msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Microsoft", "Edge", "Application", "msedge.exe")
            };
            foreach (string p in edgePaths)
            {
                if (File.Exists(p)) { isChromium = true; return p; }
            }

            string[] chromePaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Google", "Chrome", "Application", "chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), "Google", "Chrome", "Application", "chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Google", "Chrome", "Application", "chrome.exe")
            };
            foreach (string p in chromePaths)
            {
                if (File.Exists(p)) { isChromium = true; return p; }
            }

            isChromium = false;
            return null;
        }

        private static Process LaunchAppWindow(string url)
        {
            bool isChromium;
            string browser = FindBrowserExecutable(out isChromium);
            if (!string.IsNullOrEmpty(browser) && isChromium)
            {
                string args = string.Format(
                    "--app=\"{0}\" --user-data-dir=\"{1}\" --no-first-run --no-default-browser-check --window-size=1300,850",
                    url, ProfileDir
                );
                ProcessStartInfo psi = new ProcessStartInfo(browser, args);
                psi.UseShellExecute = false;
                return Process.Start(psi);
            }

            ProcessStartInfo fallback = new ProcessStartInfo(url);
            fallback.UseShellExecute = true;
            Process.Start(fallback);
            return null;
        }

        private static void AcceptLoop(TcpListener listener)
        {
            while (Running)
            {
                try
                {
                    TcpClient client = listener.AcceptTcpClient();
                    ThreadPool.QueueUserWorkItem(_ => HandleClient(client));
                }
                catch
                {
                    if (!Running) break;
                }
            }
        }

        private static void HandleClient(TcpClient client)
        {
            using (client)
            {
                try
                {
                    client.ReceiveTimeout = 15000;
                    client.SendTimeout = 15000;
                    NetworkStream ns = client.GetStream();

                    // Read HTTP headers up to \r\n\r\n
                    MemoryStream headerBuf = new MemoryStream();
                    byte[] tmp = new byte[4096];
                    int headerEnd = -1;
                    int extraCount = 0;
                    byte[] initialChunk = null;

                    while (headerEnd == -1)
                    {
                        int read = ns.Read(tmp, 0, tmp.Length);
                        if (read <= 0) return;
                        headerBuf.Write(tmp, 0, read);
                        byte[] arr = headerBuf.ToArray();
                        headerEnd = FindHeaderEnd(arr);
                        if (headerEnd != -1)
                        {
                            extraCount = arr.Length - headerEnd;
                            initialChunk = arr;
                            break;
                        }
                        if (headerBuf.Length > 65536) return;
                    }

                    string headerText = Encoding.ASCII.GetString(initialChunk, 0, headerEnd);
                    string[] lines = headerText.Split(new[] { "\r\n" }, StringSplitOptions.None);
                    if (lines.Length == 0) return;

                    string[] reqLine = lines[0].Split(' ');
                    if (reqLine.Length < 2) return;
                    string method = reqLine[0].ToUpperInvariant();
                    string rawTarget = reqLine[1];

                    int contentLength = 0;
                    for (int i = 1; i < lines.Length; i++)
                    {
                        int colon = lines[i].IndexOf(':');
                        if (colon > 0)
                        {
                            string key = lines[i].Substring(0, colon).Trim();
                            string val = lines[i].Substring(colon + 1).Trim();
                            if (key.Equals("Content-Length", StringComparison.OrdinalIgnoreCase))
                            {
                                int.TryParse(val, out contentLength);
                            }
                        }
                    }

                    byte[] bodyBytes = new byte[contentLength];
                    if (contentLength > 0)
                    {
                        int copied = Math.Min(extraCount, contentLength);
                        if (copied > 0)
                        {
                            Buffer.BlockCopy(initialChunk, headerEnd, bodyBytes, 0, copied);
                        }
                        while (copied < contentLength)
                        {
                            int n = ns.Read(bodyBytes, copied, contentLength - copied);
                            if (n <= 0) break;
                            copied += n;
                        }
                    }

                    string path = rawTarget;
                    string query = "";
                    int qIdx = rawTarget.IndexOf('?');
                    if (qIdx >= 0)
                    {
                        path = rawTarget.Substring(0, qIdx);
                        query = rawTarget.Substring(qIdx + 1);
                    }

                    RouteRequest(ns, method, path, query, bodyBytes);
                }
                catch { }
            }
        }

        private static int FindHeaderEnd(byte[] buf)
        {
            for (int i = 0; i <= buf.Length - 4; i++)
            {
                if (buf[i] == 13 && buf[i + 1] == 10 && buf[i + 2] == 13 && buf[i + 3] == 10)
                {
                    return i + 4;
                }
            }
            return -1;
        }

        private static void RouteRequest(NetworkStream ns, string method, string path, string query, byte[] bodyBytes)
        {
            if (method == "OPTIONS")
            {
                SendResponse(ns, 204, "No Content", "text/plain", new byte[0], null);
                return;
            }

            if (path == "/api/health")
            {
                string json = string.Format("{{\"ok\":true,\"mode\":\"desktop\",\"version\":{0},\"port\":{1}}}", DataVersion, ActivePort);
                SendJson(ns, 200, json);
                return;
            }

            if (path == "/api/network-info")
            {
                List<string> ips = GetLocalIpv4Addresses();
                StringBuilder urlsJson = new StringBuilder("[");
                for (int i = 0; i < ips.Count; i++)
                {
                    if (i > 0) urlsJson.Append(",");
                    urlsJson.Append("\"http://").Append(EscapeJson(ips[i])).Append(":").Append(ActivePort).Append("/\"");
                }
                urlsJson.Append("]");
                string hostName = Dns.GetHostName();
                string json = string.Format(
                    "{{\"port\":{0},\"host\":\"{1}\",\"urls\":{2},\"localUrl\":\"http://127.0.0.1:{0}/\"}}",
                    ActivePort, EscapeJson(hostName), urlsJson.ToString()
                );
                SendJson(ns, 200, json);
                return;
            }

            if (path == "/api/data")
            {
                if (method == "GET")
                {
                    lock (FileLock)
                    {
                        if (!File.Exists(DataFile))
                        {
                            SendJson(ns, 200, "{\"empty\":true,\"_version\":" + DataVersion + "}");
                        }
                        else
                        {
                            string json = File.ReadAllText(DataFile, Encoding.UTF8);
                            SendJson(ns, 200, json);
                        }
                    }
                    return;
                }
                if (method == "POST")
                {
                    string body = Encoding.UTF8.GetString(bodyBytes);
                    lock (FileLock)
                    {
                        string tmp = DataFile + ".tmp";
                        File.WriteAllText(tmp, body, Encoding.UTF8);
                        if (File.Exists(DataFile)) File.Delete(DataFile);
                        File.Move(tmp, DataFile);
                        DataVersion = DateTime.UtcNow.Ticks;
                    }
                    SendJson(ns, 200, "{\"saved\":true,\"version\":" + DataVersion + "}");
                    return;
                }
            }

            if (path == "/api/pdf" && method == "POST")
            {
                HandlePdfExport(ns, query, bodyBytes);
                return;
            }

            if (path == "/api/open-reports" && method == "POST")
            {
                Process.Start("explorer.exe", ReportsDir);
                SendJson(ns, 200, "{\"opened\":true}");
                return;
            }

            // Static files
            string relPath = path.TrimStart('/');
            if (string.IsNullOrEmpty(relPath)) relPath = "index.html";
            if (relPath.Contains("..") || relPath.Contains(":") ||
                relPath.StartsWith("data/", StringComparison.OrdinalIgnoreCase) ||
                relPath.StartsWith("app-profile/", StringComparison.OrdinalIgnoreCase))
            {
                SendResponse(ns, 403, "Forbidden", "text/plain", Encoding.UTF8.GetBytes("Forbidden"), null);
                return;
            }

            string fullPath = Path.Combine(BaseDir, relPath.Replace('/', Path.DirectorySeparatorChar));
            if (!File.Exists(fullPath))
            {
                SendResponse(ns, 404, "Not Found", "text/plain", Encoding.UTF8.GetBytes("Not Found"), null);
                return;
            }

            byte[] fileBytes = File.ReadAllBytes(fullPath);
            SendResponse(ns, 200, "OK", GetMimeType(fullPath), fileBytes, null);
        }

        private static void HandlePdfExport(NetworkStream ns, string query, byte[] bodyBytes)
        {
            bool isChromium;
            string browser = FindBrowserExecutable(out isChromium);
            if (string.IsNullOrEmpty(browser) || !isChromium)
            {
                SendJson(ns, 500, "{\"error\":\"Chromium browser not found.\"}");
                return;
            }

            string filePrefix = GetQueryParam(query, "name");
            if (string.IsNullOrEmpty(filePrefix)) filePrefix = "VH-Engineering-Report";
            string safeName = SanitizeFileName(filePrefix);
            string htmlBody = Encoding.UTF8.GetString(bodyBytes);

            string tmpHtml = Path.Combine(DataDir, "tmp-report-" + Guid.NewGuid().ToString("N") + ".html");
            string pdfFileName = safeName.EndsWith(".pdf", StringComparison.OrdinalIgnoreCase) ? safeName : (safeName + ".pdf");
            string pdfPath = Path.Combine(ReportsDir, pdfFileName);

            try
            {
                File.WriteAllText(tmpHtml, htmlBody, Encoding.UTF8);
                string fileUri = new Uri(tmpHtml).AbsoluteUri;
                string args = string.Format(
                    "--headless --disable-gpu --no-pdf-header-footer --print-to-pdf=\"{0}\" \"{1}\"",
                    pdfPath, fileUri
                );

                ProcessStartInfo psi = new ProcessStartInfo(browser, args);
                psi.CreateNoWindow = true;
                psi.UseShellExecute = false;
                using (Process p = Process.Start(psi))
                {
                    p.WaitForExit(20000);
                }

                if (!File.Exists(pdfPath))
                {
                    SendJson(ns, 500, "{\"error\":\"PDF generation failed.\"}");
                    return;
                }

                byte[] pdfBytes = File.ReadAllBytes(pdfPath);
                Dictionary<string, string> extra = new Dictionary<string, string>();
                extra["Content-Disposition"] = "attachment; filename=\"" + pdfFileName + "\"";
                SendResponse(ns, 200, "OK", "application/pdf", pdfBytes, extra);
            }
            finally
            {
                try { if (File.Exists(tmpHtml)) File.Delete(tmpHtml); } catch { }
            }
        }

        private static List<string> GetLocalIpv4Addresses()
        {
            List<string> list = new List<string>();
            try
            {
                foreach (NetworkInterface ni in NetworkInterface.GetAllNetworkInterfaces())
                {
                    if (ni.OperationalStatus != OperationalStatus.Up) continue;
                    if (ni.NetworkInterfaceType == NetworkInterfaceType.Loopback) continue;
                    IPInterfaceProperties props = ni.GetIPProperties();
                    foreach (UnicastIPAddressInformation addr in props.UnicastAddresses)
                    {
                        if (addr.Address.AddressFamily == AddressFamily.InterNetwork && !IPAddress.IsLoopback(addr.Address))
                        {
                            string ip = addr.Address.ToString();
                            if (!ip.StartsWith("169.254.")) list.Add(ip);
                        }
                    }
                }
            }
            catch { }
            return list;
        }

        private static string GetQueryParam(string query, string key)
        {
            if (string.IsNullOrEmpty(query)) return null;
            string[] parts = query.Split('&');
            foreach (string part in parts)
            {
                int eq = part.IndexOf('=');
                if (eq > 0)
                {
                    string k = Uri.UnescapeDataString(part.Substring(0, eq));
                    if (k == key)
                    {
                        return Uri.UnescapeDataString(part.Substring(eq + 1));
                    }
                }
            }
            return null;
        }

        private static string SanitizeFileName(string s)
        {
            foreach (char c in Path.GetInvalidFileNameChars())
            {
                s = s.Replace(c, '-');
            }
            return string.IsNullOrEmpty(s) ? "VH-Engineering-Report" : s;
        }

        private static string EscapeJson(string s)
        {
            if (s == null) return "";
            return s.Replace("\\", "\\\\").Replace("\"", "\\\"");
        }

        private static void SendJson(NetworkStream ns, int status, string json)
        {
            string reason = status == 200 ? "OK" : "Error";
            SendResponse(ns, status, reason, "application/json; charset=utf-8", Encoding.UTF8.GetBytes(json), null);
        }

        private static void SendResponse(NetworkStream ns, int status, string reason, string contentType, byte[] body, Dictionary<string, string> extraHeaders)
        {
            StringBuilder sb = new StringBuilder();
            sb.AppendFormat("HTTP/1.1 {0} {1}\r\n", status, reason);
            sb.AppendFormat("Content-Type: {0}\r\n", contentType);
            sb.AppendFormat("Content-Length: {0}\r\n", body.Length);
            sb.Append("Cache-Control: no-store\r\n");
            sb.Append("Connection: close\r\n");
            if (extraHeaders != null)
            {
                foreach (var kv in extraHeaders)
                {
                    sb.AppendFormat("{0}: {1}\r\n", kv.Key, kv.Value);
                }
            }
            sb.Append("\r\n");
            byte[] headerBytes = Encoding.ASCII.GetBytes(sb.ToString());
            ns.Write(headerBytes, 0, headerBytes.Length);
            if (body.Length > 0)
            {
                ns.Write(body, 0, body.Length);
            }
            ns.Flush();
        }

        private static string GetMimeType(string file)
        {
            string ext = Path.GetExtension(file).ToLowerInvariant();
            switch (ext)
            {
                case ".html": return "text/html; charset=utf-8";
                case ".css": return "text/css; charset=utf-8";
                case ".js": return "application/javascript; charset=utf-8";
                case ".json": return "application/json; charset=utf-8";
                case ".ico": return "image/x-icon";
                case ".png": return "image/png";
                case ".svg": return "image/svg+xml";
                default: return "application/octet-stream";
            }
        }
    }
}
