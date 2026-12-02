const STORAGE_KEY = "vh_engineering_data_v1";

const EXPENSE_CATEGORIES = [
  "Materials & Parts",
  "Labor / Salaries",
  "Electricity & Utilities",
  "Transport & Fuel",
  "Equipment & Tools",
  "Other"
];

const PAYMENT_METHODS = ["Cash", "Bank Transfer", "Cheque", "Card"];
const JOB_STATUSES = ["Pending", "In Progress", "Completed"];
const DOC_STATUSES = ["Draft", "Sent", "Accepted", "Paid"];

const I18N = {
  en: {
    brandTagline: "Workshop & Accounts",
    navDashboard: "Dashboard",
    navJobs: "Jobs & Prices",
    navIncome: "Money Received",
    navExpenses: "Expenses",
    navHomeDeposit: "Home Deposit",
    navDocs: "Quotations & Invoices",
    navReport: "Monthly PDF Report",
    navSettings: "Settings & Backup",
    mobileConnectBtn: "Connect Mobile",
    offlineSaved: "Saved on this PC",
    mobileSaved: "Connected to PC Server",
    selectMonth: "Month:",
    allMonths: "All Time",
    syncBtn: "Sync",
    downloadPdf: "Download Monthly PDF",
    addJobBtn: "Add New Job",
    addIncomeBtn: "Record Money Received",
    addExpenseBtn: "Add Expense",
    addHomeBtn: "Add Home Deposit",
    addQuotationBtn: "New Quotation / Invoice",
    newQuotationBtn: "New Quotation",
    newInvoiceBtn: "New Invoice",
    kpiJobsValue: "Total Jobs Value",
    kpiIncome: "Money Received",
    kpiExpenses: "Company Expenses",
    kpiHomeDeposit: "Home Deposit",
    kpiRemainingCash: "Company Cash Balance",
    cashflowOverview: "Financial Overview",
    expenseBreakdown: "Expenses by Category",
    recentActivity: "Recent Transactions",
    colDate: "Date",
    colType: "Type",
    colDescription: "Description",
    colParty: "Details",
    colAmount: "Amount",
    colJobWork: "Work Description",
    colCustomer: "Customer",
    colStatus: "Status",
    colJobPrice: "Job Price",
    colPaid: "Paid",
    colBalance: "Balance",
    colActions: "Actions",
    colMethod: "Method",
    colCategory: "Category",
    colRecipient: "Given To",
    colDocNo: "Doc No",
    colTotal: "Total",
    allStatuses: "All Statuses",
    statusPending: "Pending",
    statusInProgress: "In Progress",
    statusCompleted: "Completed",
    allCategories: "All Categories",
    allDocTypes: "All",
    docTypeQuotation: "Quotation",
    docTypeInvoice: "Invoice",
    exportCsv: "Export CSV",
    pdfHint: "Click Save / Download PDF to download your A4 monthly report directly, or click Print for paper printing.",
    savePdfBtn: "Save / Download PDF",
    printReportBtn: "Print",
    openReportsBtn: "Open Reports Folder",
    companyProfile: "Company Profile",
    companyNameLabel: "Company Name",
    companyTaglineLabel: "Tagline / Services",
    companyAddressLabel: "Address",
    companyPhoneLabel: "Phone Number",
    currencyLabel: "Currency Prefix",
    bankDetailsLabel: "Bank / Payment Details (for Invoices)",
    saveSettingsBtn: "Save Company Details",
    backupRestoreTitle: "Data Backup & Restore",
    backupDesc: "Export a backup file (.json) regularly so your records are always safe.",
    downloadBackupBtn: "Download Backup (.json)",
    restoreBackupBtn: "Restore from Backup (.json)",
    demoDataTitle: "Sample Data & Reset",
    loadDemoBtn: "Load Sample Data",
    clearAllBtn: "Clear All Data",
    customerPhone: "Phone",
    notesLabel: "Notes",
    linkToJob: "Link to Job (Optional)",
    cancelBtn: "Cancel",
    saveBtn: "Save",
    closeBtn: "Close",
    refreshBtn: "Refresh",
    searchJobs: "Search jobs or customer...",
    searchIncome: "Search payments or customer...",
    searchExpenses: "Search expenses...",
    searchHome: "Search home deposits...",
    searchDocs: "Search quotation or invoice...",
    noData: "No records found for this period.",
    mobileConnectTitle: "Connect from Mobile Phone",
    mobileConnectDesc: "Connect your phone to the same Wi-Fi network as this computer and open one of the links below in Chrome or Safari to update records from your phone.",
    mobileFirewallTip: "Note: If Windows Firewall asks for permission, allow access on Private networks. Changes made on your phone sync automatically.",
    docValidUntil: "Valid Until / Due Date",
    docItemsTitle: "Items / Work Breakdown",
    addItemBtn: "Add Item",
    docDiscount: "Discount",
    docAdvancePaid: "Advance / Paid",
    docTermsLabel: "Terms & Notes",
    itemDescPlaceholder: "Item or work description",
    qtyPlaceholder: "Qty",
    unitPricePlaceholder: "Unit Price",
    // Report labels
    repTitle: "Monthly Financial Statement",
    repPeriod: "Period",
    repGenerated: "Generated",
    repJobsSec: "1. Jobs & Works Performed",
    repIncomeSec: "2. Money Received",
    repExpenseSec: "3. Company Expenses",
    repHomeSec: "4. Home Deposits",
    repPreparedBy: "Prepared By",
    repApprovedBy: "Approved By",
    repBusinessProfit: "Business Net Profit",
    repPendingJobs: "Pending from jobs",
    repJobsCount: "jobs",
    repReceiptsCount: "receipts",
    repExpensesCount: "expenses",
    repDepositsCount: "deposits",
    // Quotation/Invoice labels
    docQuotationHeading: "QUOTATION",
    docInvoiceHeading: "INVOICE",
    docTo: "Customer",
    docDateLabel: "Date",
    docValidLabel: "Valid Until",
    docDueLabel: "Due Date",
    docSubtotal: "Subtotal",
    docBankInfo: "Payment / Bank Details",
    docAuthSig: "Authorized Signature",
    docCustSig: "Customer Acceptance",
    // Enums
    enums: {
      "Materials & Parts": "Materials & Parts",
      "Labor / Salaries": "Labor / Salaries",
      "Electricity & Utilities": "Electricity & Utilities",
      "Transport & Fuel": "Transport & Fuel",
      "Equipment & Tools": "Equipment & Tools",
      "Other": "Other",
      "Cash": "Cash",
      "Bank Transfer": "Bank Transfer",
      "Cheque": "Cheque",
      "Card": "Card",
      "Pending": "Pending",
      "In Progress": "In Progress",
      "Completed": "Completed",
      "Draft": "Draft",
      "Sent": "Sent",
      "Accepted": "Accepted",
      "Paid": "Paid",
      "Quotation": "Quotation",
      "Invoice": "Invoice",
      "Job": "Job",
      "Received": "Received",
      "Expense": "Expense",
      "Home Deposit": "Home Deposit"
    },
    btnPay: "Pay",
    btnEdit: "Edit",
    btnDel: "Del",
    btnView: "View",
    btnToInvoice: "To Invoice",
    btnToJob: "To Job",
    allTimeLabel: "All Time",
    totalLabel: "Total",
    notLinkedOption: "General / Not linked to a job"
  },
  si: {
    brandTagline: "වැඩපොළ සහ ගිණුම් පද්ධතිය",
    navDashboard: "මුල් පිටුව",
    navJobs: "කරන වැඩ සහ මිල",
    navIncome: "ලැබුණු මුදල්",
    navExpenses: "වියදම්",
    navHomeDeposit: "ගෙදරට දුන්න මුදල්",
    navDocs: "Quotation සහ Invoice",
    navReport: "මාසික PDF වාර්තාව",
    navSettings: "සැකසුම් සහ Backup",
    mobileConnectBtn: "දුරකථනය සම්බන්ධ කරන්න",
    offlineSaved: "මෙම පරිගණකයේ සුරැකේ",
    mobileSaved: "පරිගණකය සමඟ සම්බන්ධයි",
    selectMonth: "මාසය:",
    allMonths: "සියලුම මාස",
    syncBtn: "Sync කරන්න",
    downloadPdf: "මාසික PDF බාගන්න",
    addJobBtn: "නව වැඩක් එක් කරන්න",
    addIncomeBtn: "ලැබුණු මුදල් දමන්න",
    addExpenseBtn: "වියදමක් දමන්න",
    addHomeBtn: "ගෙදරට දුන්න මුදල දමන්න",
    addQuotationBtn: "නව Quotation / Invoice",
    newQuotationBtn: "නව Quotation",
    newInvoiceBtn: "නව Invoice",
    kpiJobsValue: "මුළු වැඩ වටිනාකම",
    kpiIncome: "ලැබුණු මුදල්",
    kpiExpenses: "ව්‍යාපාර වියදම්",
    kpiHomeDeposit: "ගෙදරට දුන්න මුදල්",
    kpiRemainingCash: "ව්‍යාපාරයේ ඉතිරි මුදල්",
    cashflowOverview: "මූල්‍ය සාරාංශය",
    expenseBreakdown: "වියදම් වර්ගීකරණය",
    recentActivity: "මෑත ගනුදෙනු",
    colDate: "දිනය",
    colType: "වර්ගය",
    colDescription: "විස්තරය",
    colParty: "තොරතුරු",
    colAmount: "මුදල",
    colJobWork: "වැඩේ විස්තරය",
    colCustomer: "පාරිභෝගිකයා",
    colStatus: "තත්ත්වය",
    colJobPrice: "වැඩේ මිල",
    colPaid: "ගෙවූ මුදල",
    colBalance: "ඉතිරි මුදල",
    colActions: "ක්‍රියා",
    colMethod: "ගෙවීම් ක්‍රමය",
    colCategory: "වර්ගය",
    colRecipient: "දුන්නේ කාටද",
    colDocNo: "අංකය",
    colTotal: "මුළු මුදල",
    allStatuses: "සියලු තත්ත්වයන්",
    statusPending: "ආරම්භ කර නැත",
    statusInProgress: "සිදු කරමින් පවතී",
    statusCompleted: "අවසන්",
    allCategories: "සියලු වර්ග",
    allDocTypes: "සියල්ල",
    docTypeQuotation: "Quotation",
    docTypeInvoice: "Invoice",
    exportCsv: "CSV බාගන්න",
    pdfHint: "මාසික A4 PDF වාර්තාව කෙලින්ම බාගැනීමට PDF බාගන්න ඔබන්න. කඩදාසියට Print කිරීමට Print ඔබන්න.",
    savePdfBtn: "PDF බාගන්න",
    printReportBtn: "Print කරන්න",
    openReportsBtn: "Reports ෆෝල්ඩරය",
    companyProfile: "ආයතනයේ විස්තර",
    companyNameLabel: "ආයතනයේ නම",
    companyTaglineLabel: "සේවාවන්",
    companyAddressLabel: "ලිපිනය",
    companyPhoneLabel: "දුරකථන අංකය",
    currencyLabel: "මුදල් ඒකකය",
    bankDetailsLabel: "බැංකු ගිණුම් විස්තර (Invoice සඳහා)",
    saveSettingsBtn: "විස්තර සුරකින්න",
    backupRestoreTitle: "දත්ත Backup සහ Restore",
    backupDesc: "ඔබේ දත්ත ආරක්ෂිතව තබා ගැනීමට නිතර Backup (.json) ගොනුවක් බාගත කර තබා ගන්න.",
    downloadBackupBtn: "Backup බාගන්න (.json)",
    restoreBackupBtn: "Backup එකකින් ලබාගන්න (.json)",
    demoDataTitle: "නියැදි දත්ත සහ Reset",
    loadDemoBtn: "නියැදි දත්ත දමන්න",
    clearAllBtn: "සියලු දත්ත මකන්න",
    customerPhone: "දුරකථන අංකය",
    notesLabel: "සටහන්",
    linkToJob: "වැඩකට සම්බන්ධ කරන්න",
    cancelBtn: "අවලංගු කරන්න",
    saveBtn: "සුරකින්න",
    closeBtn: "වසන්න",
    refreshBtn: "නැවුම් කරන්න",
    searchJobs: "වැඩ හෝ පාරිභෝගිකයා සොයන්න...",
    searchIncome: "ගෙවීම් සොයන්න...",
    searchExpenses: "වියදම් සොයන්න...",
    searchHome: "ගෙදරට දුන්න මුදල් සොයන්න...",
    searchDocs: "Quotation හෝ Invoice සොයන්න...",
    noData: "මෙම කාලසීමාව සඳහා දත්ත නොමැත.",
    mobileConnectTitle: "දුරකථනයෙන් සම්බන්ධ වන්න",
    mobileConnectDesc: "ඔබේ දුරකථනය මෙම පරිගණකය ඇති Wi-Fi ජාලයටම සම්බන්ධ කර, පහත ලින්ක් එක Chrome හෝ Safari වල open කර දුරකථනයෙන් දත්ත ඇතුළත් කරන්න.",
    mobileFirewallTip: "සටහන: Windows Firewall අවසරය ඉල්ලුවොත් Private networks සඳහා Allow කරන්න. දුරකථනයෙන් දමන දත්ත ඉබේම පරිගණකයට යාවත්කාලීන වේ.",
    docValidUntil: "වලංගු / ගෙවිය යුතු දිනය",
    docItemsTitle: "වැඩ සහ අයිතම විස්තර",
    addItemBtn: "අයිතමයක් එක් කරන්න",
    docDiscount: "වට්ටම",
    docAdvancePaid: "අත්තිකාරම් / ගෙවූ මුදල",
    docTermsLabel: "කොන්දේසි සහ සටහන්",
    itemDescPlaceholder: "වැඩේ හෝ අයිතමයේ විස්තරය",
    qtyPlaceholder: "ප්‍රමාණය",
    unitPricePlaceholder: "ඒකක මිල",
    // Report labels (pure Sinhala)
    repTitle: "මාසික මූල්‍ය වාර්තාව",
    repPeriod: "කාලසීමාව",
    repGenerated: "නිකුත් කළ දිනය",
    repJobsSec: "1. කරන ලද වැඩ සහ මිල ගණන්",
    repIncomeSec: "2. ලැබුණු මුදල්",
    repExpenseSec: "3. ව්‍යාපාර වියදම්",
    repHomeSec: "4. ගෙදරට දුන්න මුදල්",
    repPreparedBy: "සකස් කළේ",
    repApprovedBy: "අනුමත කළේ",
    repBusinessProfit: "ව්‍යාපාරයේ ශුද්ධ ලාභය",
    repPendingJobs: "වැඩ වලින් ලැබීමට ඇති මුදල",
    repJobsCount: "වැඩ",
    repReceiptsCount: "ගෙවීම්",
    repExpensesCount: "වියදම්",
    repDepositsCount: "තැන්පතු",
    // Quotation/Invoice labels (pure Sinhala)
    docQuotationHeading: "මිල ගණන් පත්‍රිකාව (QUOTATION)",
    docInvoiceHeading: "බිල්පත (INVOICE)",
    docTo: "පාරිභෝගිකයා",
    docDateLabel: "දිනය",
    docValidLabel: "වලංගු දිනය",
    docDueLabel: "ගෙවිය යුතු දිනය",
    docSubtotal: "උප එකතුව",
    docBankInfo: "බැංකු ගිණුම් විස්තර",
    docAuthSig: "බලයලත් අත්සන",
    docCustSig: "පාරිභෝගික අත්සන",
    enums: {
      "Materials & Parts": "අමුද්‍රව්‍ය සහ කොටස්",
      "Labor / Salaries": "සේවක වැටුප්",
      "Electricity & Utilities": "විදුලි සහ ජල බිල්පත්",
      "Transport & Fuel": "ප්‍රවාහන සහ ඉන්ධන",
      "Equipment & Tools": "උපකරණ සහ ආයුධ",
      "Other": "වෙනත්",
      "Cash": "මුදල්",
      "Bank Transfer": "බැංකු හුවමාරු",
      "Cheque": "චෙක්පත්",
      "Card": "කාඩ්පත්",
      "Pending": "ආරම්භ කර නැත",
      "In Progress": "සිදු කරමින් පවතී",
      "Completed": "අවසන්",
      "Draft": "කෙටුම්පත",
      "Sent": "යවා ඇත",
      "Accepted": "පිළිගත්තා",
      "Paid": "ගෙවා අවසන්",
      "Quotation": "Quotation",
      "Invoice": "Invoice",
      "Job": "වැඩක්",
      "Received": "ලැබුණු මුදලක්",
      "Expense": "වියදමක්",
      "Home Deposit": "ගෙදරට දුන්න මුදලක්"
    },
    btnPay: "ගෙවීම්",
    btnEdit: "වෙනස්",
    btnDel: "මකන්න",
    btnView: "බලන්න",
    btnToInvoice: "Invoice කරන්න",
    btnToJob: "වැඩක් ලෙස",
    allTimeLabel: "සියලුම කාලය",
    totalLabel: "එකතුව",
    notLinkedOption: "සාමාන්‍ය / වැඩකට සම්බන්ධ නැත"
  }
};

function getDefaultData() {
  return {
    settings: {
      companyName: "VH Engineering",
      tagline: "Engineering, Fabrication & Technical Services",
      address: "Sri Lanka",
      phone: "",
      currency: "Rs.",
      bankDetails: "",
      lang: "en"
    },
    jobs: [],
    income: [],
    expenses: [],
    homeDeposits: [],
    docs: []
  };
}

let state = loadState();
let activeTab = "dashboard";
let selectedMonth = getCurrentMonthStr();
let desktopMode = false;
let lastKnownVersion = 0;
let activePreviewDocId = null;

function t(key) {
  const lang = state.settings.lang === "si" ? "si" : "en";
  return I18N[lang][key] ?? I18N.en[key] ?? key;
}

function tEnum(val) {
  const lang = state.settings.lang === "si" ? "si" : "en";
  return (I18N[lang].enums && I18N[lang].enums[val]) || val || "";
}

function getCurrentMonthStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function getTodayStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function normalizeState(parsed) {
  const base = getDefaultData();
  return {
    settings: { ...base.settings, ...(parsed.settings || {}) },
    jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
    income: Array.isArray(parsed.income) ? parsed.income : [],
    expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
    homeDeposits: Array.isArray(parsed.homeDeposits) ? parsed.homeDeposits : [],
    docs: Array.isArray(parsed.docs) ? parsed.docs : []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    return normalizeState(JSON.parse(raw));
  } catch {
    return getDefaultData();
  }
}

function saveState() {
  const json = JSON.stringify(state);
  localStorage.setItem(STORAGE_KEY, json);
  if (desktopMode) {
    fetch("/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: json
    })
      .then((r) => r.json())
      .then((res) => {
        if (res && res.version) lastKnownVersion = res.version;
      })
      .catch(() => {});
  }
}

async function syncFromServer(manual = false) {
  if (!location.protocol.startsWith("http")) return;
  try {
    const h = await fetch("/api/health");
    if (!h.ok) return;
    const info = await h.json();
    if (!info || info.mode !== "desktop") return;

    desktopMode = true;
    const openBtn = document.getElementById("openReportsFolderBtn");
    if (openBtn) openBtn.hidden = false;

    const isLocalHost = location.hostname === "127.0.0.1" || location.hostname === "localhost";
    const syncNote = document.getElementById("syncStatusNote");
    if (syncNote) {
      syncNote.textContent = isLocalHost ? t("offlineSaved") : t("mobileSaved");
    }

    if (manual || (info.version && info.version !== lastKnownVersion)) {
      const res = await fetch("/api/data");
      if (res.ok) {
        const diskData = await res.json();
        if (diskData && !diskData.empty) {
          state = normalizeState(diskData);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          lastKnownVersion = info.version || Date.now();
          applyLanguage();
          renderAll();
          if (manual) showToast("Synced!");
        } else if (
          state.jobs.length ||
          state.income.length ||
          state.expenses.length ||
          state.homeDeposits.length ||
          state.docs.length
        ) {
          saveState();
        } else {
          lastKnownVersion = info.version || 0;
        }
      }
    }
  } catch {
    // Offline file:// fallback
  }
}

function uid(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMoney(amount) {
  const num = Number(amount) || 0;
  const prefix = state.settings.currency || "Rs.";
  return `${prefix} ${num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function formatMonthLabel(monthStr) {
  if (monthStr === "all") return t("allTimeLabel");
  const [y, m] = monthStr.split("-");
  const date = new Date(Number(y), Number(m) - 1, 1);
  return date.toLocaleDateString(state.settings.lang === "si" ? "si-LK" : "en-US", {
    year: "numeric",
    month: "long"
  });
}

function matchesMonth(dateStr) {
  if (selectedMonth === "all") return true;
  return typeof dateStr === "string" && dateStr.startsWith(selectedMonth);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

// Populate localized <select> options cleanly in one language
function populateLocalizedSelects() {
  const methodHtml = PAYMENT_METHODS.map((m) => `<option value="${m}">${escapeHtml(tEnum(m))}</option>`).join("");
  ["incomeMethod", "expenseMethod", "homeMethod"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = methodHtml;
    if (prev) el.value = prev;
  });

  const catHtml = EXPENSE_CATEGORIES.map((c) => `<option value="${c}">${escapeHtml(tEnum(c))}</option>`).join("");
  const expCat = document.getElementById("expenseCategory");
  if (expCat) {
    const prev = expCat.value;
    expCat.innerHTML = catHtml;
    if (prev) expCat.value = prev;
  }

  const expCatFilter = document.getElementById("expenseCatFilter");
  if (expCatFilter) {
    const prev = expCatFilter.value || "all";
    expCatFilter.innerHTML = `<option value="all">${escapeHtml(t("allCategories"))}</option>` + catHtml;
    expCatFilter.value = prev;
  }

  const docStatusEl = document.getElementById("docStatus");
  if (docStatusEl) {
    const prev = docStatusEl.value;
    docStatusEl.innerHTML = DOC_STATUSES.map((s) => `<option value="${s}">${escapeHtml(tEnum(s))}</option>`).join("");
    if (prev) docStatusEl.value = prev;
  }
}

function applyLanguage() {
  const lang = state.settings.lang === "si" ? "si" : "en";
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document.getElementById("langEnBtn").classList.toggle("active", lang === "en");
  document.getElementById("langSiBtn").classList.toggle("active", lang === "si");

  populateLocalizedSelects();

  const activeNav = document.querySelector(".nav-item.active span[data-i18n]");
  if (activeNav) {
    document.getElementById("pageTitle").textContent = activeNav.textContent;
  }
}

function switchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  const activeNav = document.querySelector(`.nav-item[data-tab="${tabName}"] span`);
  if (activeNav) {
    document.getElementById("pageTitle").textContent = activeNav.textContent;
  }
  renderAll();
}

function getJobPaidTotal(jobId) {
  return state.income
    .filter((inc) => inc.jobId === jobId)
    .reduce((sum, inc) => sum + (Number(inc.amount) || 0), 0);
}

function renderAll() {
  renderBrand();
  renderDashboard();
  renderJobsTable();
  renderIncomeTable();
  renderExpensesTable();
  renderHomeTable();
  renderDocsTable();
  if (activePreviewDocId) renderDocPreview(activePreviewDocId);
  renderReport();
  renderSettingsForm();
}

function renderBrand() {
  document.getElementById("sidebarCompanyName").textContent = state.settings.companyName || "VH Engineering";
  document.getElementById("allMonthsBtn").classList.toggle("active-filter", selectedMonth === "all");
}

function renderDashboard() {
  const jobs = state.jobs.filter((j) => matchesMonth(j.date));
  const income = state.income.filter((i) => matchesMonth(i.date));
  const expenses = state.expenses.filter((e) => matchesMonth(e.date));
  const homeDeposits = state.homeDeposits.filter((h) => matchesMonth(h.date));

  const jobsTotal = jobs.reduce((s, j) => s + (Number(j.price) || 0), 0);
  const incomeTotal = income.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  const expenseTotal = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const homeTotal = homeDeposits.reduce((s, h) => s + (Number(h.amount) || 0), 0);

  const businessProfit = incomeTotal - expenseTotal;
  const remainingCash = businessProfit - homeTotal;

  document.getElementById("kpiJobsValue").textContent = formatMoney(jobsTotal);
  document.getElementById("kpiJobsCount").textContent = `${jobs.length} ${t("repJobsCount")}`;

  document.getElementById("kpiIncomeValue").textContent = formatMoney(incomeTotal);
  document.getElementById("kpiIncomeCount").textContent = `${income.length} ${t("repReceiptsCount")}`;

  document.getElementById("kpiExpenseValue").textContent = formatMoney(expenseTotal);
  document.getElementById("kpiExpenseCount").textContent = `${expenses.length} ${t("repExpensesCount")}`;

  document.getElementById("kpiHomeValue").textContent = formatMoney(homeTotal);
  document.getElementById("kpiHomeCount").textContent = `${homeDeposits.length} ${t("repDepositsCount")}`;

  const netEl = document.getElementById("kpiNetValue");
  netEl.textContent = formatMoney(remainingCash);
  netEl.style.color = remainingCash >= 0 ? "var(--success)" : "var(--danger)";
  document.getElementById("kpiNetProfitSub").textContent = `${t("repBusinessProfit")}: ${formatMoney(businessProfit)}`;

  const maxBar = Math.max(jobsTotal, incomeTotal, expenseTotal, homeTotal, 1);
  document.getElementById("cashflowBars").innerHTML = `
    <div class="bar-row">
      <div class="bar-meta"><span>${escapeHtml(t("kpiJobsValue"))}</span><span>${formatMoney(jobsTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-jobs" style="width:${(jobsTotal / maxBar) * 100}%"></div></div>
    </div>
    <div class="bar-row">
      <div class="bar-meta"><span>${escapeHtml(t("kpiIncome"))}</span><span>${formatMoney(incomeTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-income" style="width:${(incomeTotal / maxBar) * 100}%"></div></div>
    </div>
    <div class="bar-row">
      <div class="bar-meta"><span>${escapeHtml(t("kpiExpenses"))}</span><span>${formatMoney(expenseTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-expense" style="width:${(expenseTotal / maxBar) * 100}%"></div></div>
    </div>
    <div class="bar-row">
      <div class="bar-meta"><span>${escapeHtml(t("kpiHomeDeposit"))}</span><span>${formatMoney(homeTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-home" style="width:${(homeTotal / maxBar) * 100}%"></div></div>
    </div>
  `;

  const catMap = {};
  expenses.forEach((e) => {
    const cat = e.category || "Other";
    catMap[cat] = (catMap[cat] || 0) + (Number(e.amount) || 0);
  });
  const catEntries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const catEl = document.getElementById("expenseCategoryBreakdown");
  if (catEntries.length === 0) {
    catEl.innerHTML = `<div class="text-muted">${escapeHtml(t("noData"))}</div>`;
  } else {
    catEl.innerHTML = catEntries
      .map(([cat, val]) => {
        const pct = expenseTotal > 0 ? (val / expenseTotal) * 100 : 0;
        return `
          <div class="bar-row">
            <div class="bar-meta"><span>${escapeHtml(tEnum(cat))}</span><span>${formatMoney(val)} (${pct.toFixed(0)}%)</span></div>
            <div class="bar-track"><div class="bar-fill fill-cat" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join("");
  }

  const combined = [
    ...jobs.map((j) => ({ date: j.date, type: tEnum("Job"), badge: "badge-job", desc: j.title, party: j.customer || "-", amount: Number(j.price) || 0, cls: "" })),
    ...income.map((i) => ({ date: i.date, type: tEnum("Received"), badge: "badge-income", desc: i.description, party: i.customer || "-", amount: Number(i.amount) || 0, cls: "text-positive" })),
    ...expenses.map((e) => ({ date: e.date, type: tEnum("Expense"), badge: "badge-expense", desc: e.description, party: tEnum(e.category || "Other"), amount: Number(e.amount) || 0, cls: "text-negative" })),
    ...homeDeposits.map((h) => ({ date: h.date, type: tEnum("Home Deposit"), badge: "badge-home", desc: h.description, party: h.recipient || "-", amount: Number(h.amount) || 0, cls: "text-negative" }))
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 12);

  const actBody = document.getElementById("recentActivityBody");
  if (combined.length === 0) {
    actBody.innerHTML = `<tr><td colspan="5" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
  } else {
    actBody.innerHTML = combined
      .map(
        (r) => `
        <tr>
          <td>${escapeHtml(r.date)}</td>
          <td><span class="badge ${r.badge}">${escapeHtml(r.type)}</span></td>
          <td>${escapeHtml(r.desc)}</td>
          <td>${escapeHtml(r.party)}</td>
          <td class="text-right ${r.cls}">${formatMoney(r.amount)}</td>
        </tr>
      `
      )
      .join("");
  }
}

function renderJobsTable() {
  const q = (document.getElementById("jobSearch").value || "").trim().toLowerCase();
  const statusFilter = document.getElementById("jobStatusFilter").value;

  const rows = state.jobs
    .filter((j) => matchesMonth(j.date))
    .filter((j) => (statusFilter === "all" ? true : j.status === statusFilter))
    .filter((j) => {
      if (!q) return true;
      return (
        (j.title || "").toLowerCase().includes(q) ||
        (j.customer || "").toLowerCase().includes(q) ||
        (j.notes || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("jobsTableBody");
  const tfoot = document.getElementById("jobsTableFoot");

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let totalPrice = 0, totalPaid = 0, totalBalance = 0;

  tbody.innerHTML = rows
    .map((j) => {
      const price = Number(j.price) || 0;
      const paid = getJobPaidTotal(j.id);
      const balance = Math.max(0, price - paid);
      totalPrice += price;
      totalPaid += paid;
      totalBalance += balance;

      const statusBadge =
        j.status === "Completed" ? "badge-completed" : j.status === "In Progress" ? "badge-progress" : "badge-pending";

      return `
        <tr>
          <td>${escapeHtml(j.date)}</td>
          <td>
            <strong>${escapeHtml(j.title)}</strong>
            ${j.notes ? `<div class="text-muted">${escapeHtml(j.notes)}</div>` : ""}
          </td>
          <td>
            ${escapeHtml(j.customer || "-")}
            ${j.phone ? `<div class="text-muted">${escapeHtml(j.phone)}</div>` : ""}
          </td>
          <td><span class="badge ${statusBadge}">${escapeHtml(tEnum(j.status))}</span></td>
          <td class="text-right">${formatMoney(price)}</td>
          <td class="text-right text-positive">${formatMoney(paid)}</td>
          <td class="text-right ${balance > 0 ? "text-negative" : ""}">${formatMoney(balance)}</td>
          <td class="text-right">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-success" onclick="openIncomeModalForJob('${j.id}')">+ ${escapeHtml(t("btnPay"))}</button>
              <button type="button" class="btn btn-sm btn-ghost" onclick="openJobModal('${j.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteJob('${j.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="4">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right">${formatMoney(totalPrice)}</td>
      <td class="text-right text-positive">${formatMoney(totalPaid)}</td>
      <td class="text-right">${formatMoney(totalBalance)}</td>
      <td></td>
    </tr>
  `;
}

function renderIncomeTable() {
  const q = (document.getElementById("incomeSearch").value || "").trim().toLowerCase();
  const jobMap = new Map(state.jobs.map((j) => [j.id, j]));

  const rows = state.income
    .filter((i) => matchesMonth(i.date))
    .filter((i) => {
      if (!q) return true;
      const linked = i.jobId && jobMap.get(i.jobId);
      return (
        (i.description || "").toLowerCase().includes(q) ||
        (i.customer || "").toLowerCase().includes(q) ||
        (linked && (linked.title || "").toLowerCase().includes(q))
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("incomeTableBody");
  const tfoot = document.getElementById("incomeTableFoot");

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let total = 0;
  tbody.innerHTML = rows
    .map((i) => {
      const amt = Number(i.amount) || 0;
      total += amt;
      const linkedJob = i.jobId ? jobMap.get(i.jobId) : null;
      return `
        <tr>
          <td>${escapeHtml(i.date)}</td>
          <td>
            <strong>${escapeHtml(i.description)}</strong>
            ${linkedJob ? `<div class="text-muted">${escapeHtml(linkedJob.title)}</div>` : ""}
            ${i.notes ? `<div class="text-muted">${escapeHtml(i.notes)}</div>` : ""}
          </td>
          <td>${escapeHtml(i.customer || "-")}</td>
          <td>${escapeHtml(tEnum(i.method || "Cash"))}</td>
          <td class="text-right text-positive">${formatMoney(amt)}</td>
          <td class="text-right">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-ghost" onclick="openIncomeModal('${i.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteIncome('${i.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="4">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right text-positive">${formatMoney(total)}</td>
      <td></td>
    </tr>
  `;
}

function renderExpensesTable() {
  const q = (document.getElementById("expenseSearch").value || "").trim().toLowerCase();
  const catFilter = document.getElementById("expenseCatFilter").value;

  const rows = state.expenses
    .filter((e) => matchesMonth(e.date))
    .filter((e) => (catFilter === "all" ? true : e.category === catFilter))
    .filter((e) => {
      if (!q) return true;
      return (
        (e.description || "").toLowerCase().includes(q) ||
        (e.category || "").toLowerCase().includes(q) ||
        (e.notes || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("expensesTableBody");
  const tfoot = document.getElementById("expensesTableFoot");

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let total = 0;
  tbody.innerHTML = rows
    .map((e) => {
      const amt = Number(e.amount) || 0;
      total += amt;
      return `
        <tr>
          <td>${escapeHtml(e.date)}</td>
          <td>
            <strong>${escapeHtml(e.description)}</strong>
            ${e.notes ? `<div class="text-muted">${escapeHtml(e.notes)}</div>` : ""}
          </td>
          <td>${escapeHtml(tEnum(e.category || "Other"))}</td>
          <td>${escapeHtml(tEnum(e.method || "Cash"))}</td>
          <td class="text-right text-negative">${formatMoney(amt)}</td>
          <td class="text-right">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-ghost" onclick="openExpenseModal('${e.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteExpense('${e.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="4">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right text-negative">${formatMoney(total)}</td>
      <td></td>
    </tr>
  `;
}

function renderHomeTable() {
  const q = (document.getElementById("homeSearch").value || "").trim().toLowerCase();

  const rows = state.homeDeposits
    .filter((h) => matchesMonth(h.date))
    .filter((h) => {
      if (!q) return true;
      return (
        (h.description || "").toLowerCase().includes(q) ||
        (h.recipient || "").toLowerCase().includes(q) ||
        (h.notes || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("homeTableBody");
  const tfoot = document.getElementById("homeTableFoot");

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let total = 0;
  tbody.innerHTML = rows
    .map((h) => {
      const amt = Number(h.amount) || 0;
      total += amt;
      return `
        <tr>
          <td>${escapeHtml(h.date)}</td>
          <td>
            <strong>${escapeHtml(h.description)}</strong>
            ${h.notes ? `<div class="text-muted">${escapeHtml(h.notes)}</div>` : ""}
          </td>
          <td>${escapeHtml(h.recipient || "-")}</td>
          <td>${escapeHtml(tEnum(h.method || "Cash"))}</td>
          <td class="text-right text-negative">${formatMoney(amt)}</td>
          <td class="text-right">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-ghost" onclick="openHomeModal('${h.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteHome('${h.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="4">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right text-negative">${formatMoney(total)}</td>
      <td></td>
    </tr>
  `;
}

// Quotations & Invoices
function calcDocTotals(doc) {
  const subtotal = (doc.items || []).reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.unitPrice) || 0), 0);
  const discount = Number(doc.discount) || 0;
  const grandTotal = Math.max(0, subtotal - discount);
  const paid = Number(doc.paid) || 0;
  const balance = Math.max(0, grandTotal - paid);
  return { subtotal, discount, grandTotal, paid, balance };
}

function renderDocsTable() {
  const q = (document.getElementById("docSearch").value || "").trim().toLowerCase();
  const typeFilter = document.getElementById("docTypeFilter").value;

  const rows = state.docs
    .filter((d) => matchesMonth(d.date))
    .filter((d) => (typeFilter === "all" ? true : d.type === typeFilter))
    .filter((d) => {
      if (!q) return true;
      return (
        (d.number || "").toLowerCase().includes(q) ||
        (d.customer || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("docsTableBody");
  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map((d) => {
      const totals = calcDocTotals(d);
      const typeBadge = d.type === "Invoice" ? "badge-invoice" : "badge-quotation";
      return `
        <tr>
          <td><strong>${escapeHtml(d.number)}</strong></td>
          <td><span class="badge ${typeBadge}">${escapeHtml(tEnum(d.type))}</span></td>
          <td>${escapeHtml(d.date)}</td>
          <td>
            ${escapeHtml(d.customer)}
            ${d.phone ? `<div class="text-muted">${escapeHtml(d.phone)}</div>` : ""}
          </td>
          <td><span class="badge badge-progress">${escapeHtml(tEnum(d.status || "Draft"))}</span></td>
          <td class="text-right"><strong>${formatMoney(totals.grandTotal)}</strong></td>
          <td class="text-right ${totals.balance > 0 ? "text-negative" : "text-positive"}">${formatMoney(totals.balance)}</td>
          <td class="text-right">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-primary" onclick="renderDocPreview('${d.id}')">${escapeHtml(t("btnView"))}</button>
              ${d.type === "Quotation" ? `<button type="button" class="btn btn-sm btn-success" onclick="convertQuotationToInvoice('${d.id}')">${escapeHtml(t("btnToInvoice"))}</button>` : ""}
              <button type="button" class="btn btn-sm btn-accent" onclick="createJobFromDoc('${d.id}')">${escapeHtml(t("btnToJob"))}</button>
              <button type="button" class="btn btn-sm btn-ghost" onclick="openDocModal('${d.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteDoc('${d.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderDocPreview(docId) {
  const doc = state.docs.find((d) => d.id === docId);
  if (!doc) {
    closeDocPreview();
    return;
  }
  activePreviewDocId = docId;
  const wrap = document.getElementById("docPreviewWrap");
  wrap.hidden = false;
  document.getElementById("docPreviewHeading").textContent = `${tEnum(doc.type)} — ${doc.number}`;

  const totals = calcDocTotals(doc);
  const heading = doc.type === "Invoice" ? t("docInvoiceHeading") : t("docQuotationHeading");
  const dueLabel = doc.type === "Invoice" ? t("docDueLabel") : t("docValidLabel");

  const itemsHtml = (doc.items || [])
    .map((it, idx) => {
      const qty = Number(it.qty) || 0;
      const unit = Number(it.unitPrice) || 0;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${escapeHtml(it.description)}</td>
          <td class="text-right">${qty}</td>
          <td class="text-right">${formatMoney(unit)}</td>
          <td class="text-right">${formatMoney(qty * unit)}</td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("printableDoc").innerHTML = `
    <div class="report-head">
      <div class="report-company">
        <h1>${escapeHtml(state.settings.companyName || "VH Engineering")}</h1>
        ${state.settings.tagline ? `<p>${escapeHtml(state.settings.tagline)}</p>` : ""}
        ${state.settings.address ? `<p>${escapeHtml(state.settings.address)}</p>` : ""}
        ${state.settings.phone ? `<p>${escapeHtml(t("customerPhone"))}: ${escapeHtml(state.settings.phone)}</p>` : ""}
      </div>
      <div class="report-meta">
        <h2>${escapeHtml(heading)}</h2>
        <p><strong>${escapeHtml(t("colDocNo"))}:</strong> ${escapeHtml(doc.number)}</p>
        <p><strong>${escapeHtml(t("docDateLabel"))}:</strong> ${escapeHtml(doc.date)}</p>
        ${doc.dueDate ? `<p><strong>${escapeHtml(dueLabel)}:</strong> ${escapeHtml(doc.dueDate)}</p>` : ""}
      </div>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("docTo"))}</h3>
      <p style="margin:4px 0;"><strong>${escapeHtml(doc.customer)}</strong></p>
      ${doc.phone ? `<p style="margin:2px 0; font-size:13px;">${escapeHtml(doc.phone)}</p>` : ""}
      ${doc.address ? `<p style="margin:2px 0; font-size:13px;">${escapeHtml(doc.address)}</p>` : ""}
    </div>

    <div class="report-section">
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th class="text-right">${escapeHtml(t("qtyPlaceholder"))}</th>
            <th class="text-right">${escapeHtml(t("unitPricePlaceholder"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <table class="doc-totals-table">
        <tr>
          <td>${escapeHtml(t("docSubtotal"))}</td>
          <td class="text-right">${formatMoney(totals.subtotal)}</td>
        </tr>
        ${totals.discount > 0 ? `
        <tr>
          <td>${escapeHtml(t("docDiscount"))}</td>
          <td class="text-right">- ${formatMoney(totals.discount)}</td>
        </tr>` : ""}
        <tr class="grand-row">
          <td>${escapeHtml(t("colTotal"))}</td>
          <td class="text-right">${formatMoney(totals.grandTotal)}</td>
        </tr>
        ${totals.paid > 0 ? `
        <tr>
          <td>${escapeHtml(t("docAdvancePaid"))}</td>
          <td class="text-right">${formatMoney(totals.paid)}</td>
        </tr>
        <tr>
          <td><strong>${escapeHtml(t("colBalance"))}</strong></td>
          <td class="text-right"><strong>${formatMoney(totals.balance)}</strong></td>
        </tr>` : ""}
      </table>
    </div>

    ${doc.notes ? `
    <div class="report-section">
      <h3>${escapeHtml(t("docTermsLabel"))}</h3>
      <p style="margin:4px 0; font-size:12.5px; white-space:pre-line;">${escapeHtml(doc.notes)}</p>
    </div>` : ""}

    ${state.settings.bankDetails ? `
    <div class="report-section">
      <h3>${escapeHtml(t("docBankInfo"))}</h3>
      <p style="margin:4px 0; font-size:12.5px; white-space:pre-line;">${escapeHtml(state.settings.bankDetails)}</p>
    </div>` : ""}

    <div class="report-signatures">
      <div class="sig-line">${escapeHtml(t("docCustSig"))}</div>
      <div class="sig-line">${escapeHtml(t("docAuthSig"))} — ${escapeHtml(state.settings.companyName || "VH Engineering")}</div>
    </div>
  `;

  wrap.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeDocPreview() {
  activePreviewDocId = null;
  document.getElementById("docPreviewWrap").hidden = true;
}

function printActiveDoc() {
  if (!activePreviewDocId) return;
  document.body.classList.add("printing-doc");
  setTimeout(() => {
    window.print();
    document.body.classList.remove("printing-doc");
  }, 120);
}

async function downloadActiveDocPdf() {
  if (!activePreviewDocId) return;
  const doc = state.docs.find((d) => d.id === activePreviewDocId);
  if (!doc) return;
  if (!desktopMode) {
    printActiveDoc();
    return;
  }
  const el = document.getElementById("printableDoc");
  const fileName = `${doc.type}-${doc.number}`;
  await exportHtmlElementToPdf(el.outerHTML, fileName);
}

// Monthly A4 PDF Report (Pure Single Language)
function renderReport() {
  const jobs = state.jobs.filter((j) => matchesMonth(j.date)).sort((a, b) => a.date.localeCompare(b.date));
  const income = state.income.filter((i) => matchesMonth(i.date)).sort((a, b) => a.date.localeCompare(b.date));
  const expenses = state.expenses.filter((e) => matchesMonth(e.date)).sort((a, b) => a.date.localeCompare(b.date));
  const homeDeposits = state.homeDeposits.filter((h) => matchesMonth(h.date)).sort((a, b) => a.date.localeCompare(b.date));

  const jobsTotal = jobs.reduce((s, j) => s + (Number(j.price) || 0), 0);
  const jobsPaidTotal = jobs.reduce((s, j) => s + getJobPaidTotal(j.id), 0);
  const jobsBalanceTotal = jobs.reduce((s, j) => s + Math.max(0, (Number(j.price) || 0) - getJobPaidTotal(j.id)), 0);

  const incomeTotal = income.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  const expenseTotal = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const homeTotal = homeDeposits.reduce((s, h) => s + (Number(h.amount) || 0), 0);
  const remainingCash = incomeTotal - expenseTotal - homeTotal;

  const jobMap = new Map(state.jobs.map((j) => [j.id, j]));
  const periodLabel = formatMonthLabel(selectedMonth);
  const generatedOn = new Date().toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "2-digit" });

  const jobsRowsHtml =
    jobs.length === 0
      ? `<tr><td colspan="8" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : jobs
          .map((j, idx) => {
            const price = Number(j.price) || 0;
            const paid = getJobPaidTotal(j.id);
            const bal = Math.max(0, price - paid);
            return `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHtml(j.date)}</td>
                <td>${escapeHtml(j.title)}</td>
                <td>${escapeHtml(j.customer || "-")}</td>
                <td>${escapeHtml(tEnum(j.status))}</td>
                <td class="text-right">${formatMoney(price)}</td>
                <td class="text-right">${formatMoney(paid)}</td>
                <td class="text-right">${formatMoney(bal)}</td>
              </tr>
            `;
          })
          .join("");

  const incomeRowsHtml =
    income.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : income
          .map((i, idx) => {
            const linked = i.jobId ? jobMap.get(i.jobId) : null;
            return `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHtml(i.date)}</td>
                <td>${escapeHtml(i.description)}${linked ? ` (${escapeHtml(linked.title)})` : ""}</td>
                <td>${escapeHtml(i.customer || "-")}</td>
                <td>${escapeHtml(tEnum(i.method || "Cash"))}</td>
                <td class="text-right">${formatMoney(i.amount)}</td>
              </tr>
            `;
          })
          .join("");

  const expenseRowsHtml =
    expenses.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : expenses
          .map((e, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${escapeHtml(e.date)}</td>
              <td>${escapeHtml(e.description)}</td>
              <td>${escapeHtml(tEnum(e.category || "Other"))}</td>
              <td>${escapeHtml(tEnum(e.method || "Cash"))}</td>
              <td class="text-right">${formatMoney(e.amount)}</td>
            </tr>
          `)
          .join("");

  const homeRowsHtml =
    homeDeposits.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : homeDeposits
          .map((h, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${escapeHtml(h.date)}</td>
              <td>${escapeHtml(h.description)}</td>
              <td>${escapeHtml(h.recipient || "-")}</td>
              <td>${escapeHtml(tEnum(h.method || "Cash"))}</td>
              <td class="text-right">${formatMoney(h.amount)}</td>
            </tr>
          `)
          .join("");

  document.getElementById("printableReport").innerHTML = `
    <div class="report-head">
      <div class="report-company">
        <h1>${escapeHtml(state.settings.companyName || "VH Engineering")}</h1>
        <p>${escapeHtml(state.settings.tagline || "")}</p>
        ${state.settings.address ? `<p>${escapeHtml(state.settings.address)}</p>` : ""}
        ${state.settings.phone ? `<p>${escapeHtml(t("customerPhone"))}: ${escapeHtml(state.settings.phone)}</p>` : ""}
      </div>
      <div class="report-meta">
        <h2>${escapeHtml(t("repTitle"))}</h2>
        <p><strong>${escapeHtml(t("repPeriod"))}:</strong> ${escapeHtml(periodLabel)}</p>
        <p><strong>${escapeHtml(t("repGenerated"))}:</strong> ${escapeHtml(generatedOn)}</p>
      </div>
    </div>

    <div class="report-summary-grid" style="grid-template-columns: repeat(5, 1fr);">
      <div class="report-box">
        <span>${escapeHtml(t("kpiJobsValue"))}</span>
        <strong>${formatMoney(jobsTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiIncome"))}</span>
        <strong class="text-positive">${formatMoney(incomeTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiExpenses"))}</span>
        <strong class="text-negative">${formatMoney(expenseTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiHomeDeposit"))}</span>
        <strong class="text-negative">${formatMoney(homeTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiRemainingCash"))}</span>
        <strong class="${remainingCash >= 0 ? "text-positive" : "text-negative"}">${formatMoney(remainingCash)}</strong>
      </div>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repJobsSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colJobWork"))}</th>
            <th>${escapeHtml(t("colCustomer"))}</th>
            <th>${escapeHtml(t("colStatus"))}</th>
            <th class="text-right">${escapeHtml(t("colJobPrice"))}</th>
            <th class="text-right">${escapeHtml(t("colPaid"))}</th>
            <th class="text-right">${escapeHtml(t("colBalance"))}</th>
          </tr>
        </thead>
        <tbody>${jobsRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(jobsTotal)}</td>
            <td class="text-right">${formatMoney(jobsPaidTotal)}</td>
            <td class="text-right">${formatMoney(jobsBalanceTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repIncomeSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th>${escapeHtml(t("colCustomer"))}</th>
            <th>${escapeHtml(t("colMethod"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${incomeRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(incomeTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repExpenseSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th>${escapeHtml(t("colCategory"))}</th>
            <th>${escapeHtml(t("colMethod"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${expenseRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(expenseTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repHomeSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th>${escapeHtml(t("colRecipient"))}</th>
            <th>${escapeHtml(t("colMethod"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${homeRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(homeTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-signatures">
      <div class="sig-line">${escapeHtml(t("repPreparedBy"))}</div>
      <div class="sig-line">${escapeHtml(t("repApprovedBy"))} — ${escapeHtml(state.settings.companyName || "VH Engineering")}</div>
    </div>
  `;
}

function renderSettingsForm() {
  document.getElementById("settingCompanyName").value = state.settings.companyName || "VH Engineering";
  document.getElementById("settingTagline").value = state.settings.tagline || "";
  document.getElementById("settingAddress").value = state.settings.address || "";
  document.getElementById("settingPhone").value = state.settings.phone || "";
  document.getElementById("settingCurrency").value = state.settings.currency || "Rs.";
  document.getElementById("settingBankDetails").value = state.settings.bankDetails || "";
}

// Mobile Connect Modal
async function openMobileConnectModal() {
  document.getElementById("mobileModal").hidden = false;
  await refreshNetworkInfo();
}

async function refreshNetworkInfo() {
  const box = document.getElementById("mobileUrlsBox");
  if (!desktopMode) {
    box.innerHTML = `<div class="text-muted">Launch via <strong>VH Engineering.exe</strong> on the PC to enable Mobile Wi-Fi connection.</div>`;
    return;
  }
  box.innerHTML = `<div class="text-muted">Loading...</div>`;
  try {
    const res = await fetch("/api/network-info");
    const info = await res.json();
    const urls = [...(info.urls || [])];
    if (info.host && info.port) {
      urls.push(`http://${info.host}:${info.port}/`);
    }
    if (urls.length === 0) {
      box.innerHTML = `<div class="text-muted">No active Wi-Fi / LAN network detected.</div>`;
      return;
    }
    box.innerHTML = urls
      .map(
        (u) => `
        <div class="mobile-url-row">
          <span>${escapeHtml(u)}</span>
          <button type="button" class="btn btn-sm btn-primary" onclick="copyText('${escapeHtml(u)}')">Copy</button>
        </div>
      `
      )
      .join("");
  } catch {
    box.innerHTML = `<div class="text-muted">Could not read network address.</div>`;
  }
}

function copyText(txt) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => showToast("Copied: " + txt));
  } else {
    showToast(txt);
  }
}

// Modals: Jobs
function openJobModal(editId = null) {
  const form = document.getElementById("jobForm");
  form.reset();
  if (editId) {
    const job = state.jobs.find((j) => j.id === editId);
    if (!job) return;
    document.getElementById("jobId").value = job.id;
    document.getElementById("jobDate").value = job.date;
    document.getElementById("jobStatus").value = job.status || "Pending";
    document.getElementById("jobTitle").value = job.title || "";
    document.getElementById("jobCustomer").value = job.customer || "";
    document.getElementById("jobPhone").value = job.phone || "";
    document.getElementById("jobPrice").value = job.price;
    document.getElementById("jobNotes").value = job.notes || "";
  } else {
    document.getElementById("jobId").value = "";
    document.getElementById("jobDate").value = getTodayStr();
    document.getElementById("jobStatus").value = "Pending";
  }
  document.getElementById("jobModal").hidden = false;
}

function deleteJob(id) {
  if (!confirm("Delete this job?")) return;
  state.jobs = state.jobs.filter((j) => j.id !== id);
  state.income = state.income.map((i) => (i.jobId === id ? { ...i, jobId: "" } : i));
  saveState();
  renderAll();
}

// Modals: Income
function populateJobSelect(selectedJobId = "") {
  const sel = document.getElementById("incomeJobId");
  const sorted = [...state.jobs].sort((a, b) => b.date.localeCompare(a.date));
  sel.innerHTML =
    `<option value="">— ${escapeHtml(t("notLinkedOption"))} —</option>` +
    sorted
      .map((j) => {
        const bal = Math.max(0, (Number(j.price) || 0) - getJobPaidTotal(j.id));
        return `<option value="${j.id}">${escapeHtml(j.date)} | ${escapeHtml(j.title)} (${escapeHtml(j.customer || "-")}) - ${formatMoney(bal)}</option>`;
      })
      .join("");
  sel.value = selectedJobId || "";
}

function openIncomeModal(editId = null) {
  const form = document.getElementById("incomeForm");
  form.reset();
  populateLocalizedSelects();
  if (editId) {
    const inc = state.income.find((i) => i.id === editId);
    if (!inc) return;
    populateJobSelect(inc.jobId || "");
    document.getElementById("incomeId").value = inc.id;
    document.getElementById("incomeDate").value = inc.date;
    document.getElementById("incomeMethod").value = inc.method || "Cash";
    document.getElementById("incomeDesc").value = inc.description || "";
    document.getElementById("incomeCustomer").value = inc.customer || "";
    document.getElementById("incomeAmount").value = inc.amount;
    document.getElementById("incomeNotes").value = inc.notes || "";
  } else {
    populateJobSelect("");
    document.getElementById("incomeId").value = "";
    document.getElementById("incomeDate").value = getTodayStr();
    document.getElementById("incomeMethod").value = "Cash";
  }
  document.getElementById("incomeModal").hidden = false;
}

function openIncomeModalForJob(jobId) {
  const job = state.jobs.find((j) => j.id === jobId);
  if (!job) return;
  openIncomeModal();
  document.getElementById("incomeJobId").value = job.id;
  document.getElementById("incomeDesc").value = job.title;
  document.getElementById("incomeCustomer").value = job.customer || "";
  const bal = Math.max(0, (Number(job.price) || 0) - getJobPaidTotal(job.id));
  if (bal > 0) document.getElementById("incomeAmount").value = bal.toFixed(2);
}

function deleteIncome(id) {
  if (!confirm("Delete this payment record?")) return;
  state.income = state.income.filter((i) => i.id !== id);
  saveState();
  renderAll();
}

// Modals: Expenses
function openExpenseModal(editId = null) {
  const form = document.getElementById("expenseForm");
  form.reset();
  populateLocalizedSelects();
  if (editId) {
    const exp = state.expenses.find((e) => e.id === editId);
    if (!exp) return;
    document.getElementById("expenseId").value = exp.id;
    document.getElementById("expenseDate").value = exp.date;
    document.getElementById("expenseMethod").value = exp.method || "Cash";
    document.getElementById("expenseDesc").value = exp.description || "";
    document.getElementById("expenseCategory").value = exp.category || "Materials & Parts";
    document.getElementById("expenseAmount").value = exp.amount;
    document.getElementById("expenseNotes").value = exp.notes || "";
  } else {
    document.getElementById("expenseId").value = "";
    document.getElementById("expenseDate").value = getTodayStr();
    document.getElementById("expenseMethod").value = "Cash";
    document.getElementById("expenseCategory").value = "Materials & Parts";
  }
  document.getElementById("expenseModal").hidden = false;
}

function deleteExpense(id) {
  if (!confirm("Delete this expense record?")) return;
  state.expenses = state.expenses.filter((e) => e.id !== id);
  saveState();
  renderAll();
}

// Modals: Home Deposit
function openHomeModal(editId = null) {
  const form = document.getElementById("homeForm");
  form.reset();
  populateLocalizedSelects();
  if (editId) {
    const item = state.homeDeposits.find((h) => h.id === editId);
    if (!item) return;
    document.getElementById("homeId").value = item.id;
    document.getElementById("homeDate").value = item.date;
    document.getElementById("homeMethod").value = item.method || "Cash";
    document.getElementById("homeDesc").value = item.description || "";
    document.getElementById("homeRecipient").value = item.recipient || "";
    document.getElementById("homeAmount").value = item.amount;
    document.getElementById("homeNotes").value = item.notes || "";
  } else {
    document.getElementById("homeId").value = "";
    document.getElementById("homeDate").value = getTodayStr();
    document.getElementById("homeMethod").value = "Cash";
  }
  document.getElementById("homeModal").hidden = false;
}

function deleteHome(id) {
  if (!confirm("Delete this home deposit record?")) return;
  state.homeDeposits = state.homeDeposits.filter((h) => h.id !== id);
  saveState();
  renderAll();
}

// Modals: Quotation / Invoice
function nextDocNumber(type) {
  const prefix = type === "Invoice" ? "INV" : "QT";
  const year = new Date().getFullYear();
  const count = state.docs.filter((d) => d.type === type).length + 1;
  return `${prefix}-${year}-${String(count).padStart(3, "0")}`;
}

function addDocItemRow(item = { description: "", qty: 1, unitPrice: "" }) {
  const container = document.getElementById("docItemsContainer");
  const row = document.createElement("div");
  row.className = "doc-item-row";
  row.innerHTML = `
    <input type="text" class="di-desc" placeholder="${escapeHtml(t("itemDescPlaceholder"))}" value="${escapeHtml(item.description || "")}" required />
    <input type="number" class="di-qty" min="0.01" step="0.01" placeholder="${escapeHtml(t("qtyPlaceholder"))}" value="${item.qty ?? 1}" required />
    <input type="number" class="di-price" min="0" step="0.01" placeholder="${escapeHtml(t("unitPricePlaceholder"))}" value="${item.unitPrice ?? ""}" required />
    <div class="doc-item-total">${formatMoney((Number(item.qty) || 0) * (Number(item.unitPrice) || 0))}</div>
    <button type="button" class="btn btn-sm btn-danger-outline" onclick="this.parentElement.remove(); updateDocTotalPreview();">&times;</button>
  `;
  row.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", updateDocTotalPreview));
  container.appendChild(row);
  updateDocTotalPreview();
}

function updateDocTotalPreview() {
  let subtotal = 0;
  document.querySelectorAll("#docItemsContainer .doc-item-row").forEach((row) => {
    const q = parseFloat(row.querySelector(".di-qty").value) || 0;
    const p = parseFloat(row.querySelector(".di-price").value) || 0;
    const lineTotal = q * p;
    row.querySelector(".doc-item-total").textContent = formatMoney(lineTotal);
    subtotal += lineTotal;
  });
  const discount = parseFloat(document.getElementById("docDiscount").value) || 0;
  const grand = Math.max(0, subtotal - discount);
  document.getElementById("docGrandTotalPreview").textContent = formatMoney(grand);
}

function openDocModal(editId = null, defaultType = "Quotation") {
  const form = document.getElementById("docForm");
  form.reset();
  populateLocalizedSelects();
  const container = document.getElementById("docItemsContainer");
  container.innerHTML = "";

  if (editId) {
    const doc = state.docs.find((d) => d.id === editId);
    if (!doc) return;
    document.getElementById("docId").value = doc.id;
    document.getElementById("docType").value = doc.type || "Quotation";
    document.getElementById("docNumber").value = doc.number || "";
    document.getElementById("docStatus").value = doc.status || "Draft";
    document.getElementById("docDate").value = doc.date || getTodayStr();
    document.getElementById("docDueDate").value = doc.dueDate || "";
    document.getElementById("docCustomer").value = doc.customer || "";
    document.getElementById("docPhone").value = doc.phone || "";
    document.getElementById("docAddress").value = doc.address || "";
    document.getElementById("docDiscount").value = doc.discount || 0;
    document.getElementById("docPaid").value = doc.paid || 0;
    document.getElementById("docNotes").value = doc.notes || "";
    (doc.items && doc.items.length ? doc.items : [{ description: "", qty: 1, unitPrice: "" }]).forEach((it) =>
      addDocItemRow(it)
    );
  } else {
    document.getElementById("docId").value = "";
    document.getElementById("docType").value = defaultType;
    document.getElementById("docNumber").value = nextDocNumber(defaultType);
    document.getElementById("docStatus").value = "Draft";
    document.getElementById("docDate").value = getTodayStr();
    document.getElementById("docDiscount").value = 0;
    document.getElementById("docPaid").value = 0;
    addDocItemRow();
  }
  updateDocTotalPreview();
  document.getElementById("docModal").hidden = false;
}

function convertQuotationToInvoice(docId) {
  const q = state.docs.find((d) => d.id === docId);
  if (!q) return;
  const inv = {
    ...q,
    id: uid("doc"),
    type: "Invoice",
    number: nextDocNumber("Invoice"),
    date: getTodayStr(),
    status: "Sent",
    items: (q.items || []).map((it) => ({ ...it }))
  };
  state.docs.push(inv);
  saveState();
  renderAll();
  renderDocPreview(inv.id);
  showToast(`Created ${inv.number}`);
}

function createJobFromDoc(docId) {
  const doc = state.docs.find((d) => d.id === docId);
  if (!doc) return;
  const totals = calcDocTotals(doc);
  const title = (doc.items || []).map((i) => i.description).filter(Boolean).join(", ") || doc.number;
  state.jobs.push({
    id: uid("job"),
    date: doc.date || getTodayStr(),
    title,
    customer: doc.customer || "",
    phone: doc.phone || "",
    price: totals.grandTotal,
    status: "Pending",
    notes: `${doc.type} ${doc.number}`
  });
  saveState();
  renderAll();
  showToast("Added to Jobs!");
}

function deleteDoc(id) {
  if (!confirm("Delete this document?")) return;
  state.docs = state.docs.filter((d) => d.id !== id);
  if (activePreviewDocId === id) closeDocPreview();
  saveState();
  renderAll();
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

// PDF Generation helper (for Monthly Report AND Quotations/Invoices)
async function exportHtmlElementToPdf(innerHtml, fileNamePrefix) {
  const fullHtml = `<!DOCTYPE html>
<html lang="${state.settings.lang === "si" ? "si" : "en"}">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="${location.origin}/styles.css" />
  <style>
    body { background: #fff !important; margin: 0; padding: 0; }
    .a4-sheet { border: none !important; box-shadow: none !important; padding: 0 !important; max-width: none !important; }
  </style>
</head>
<body>
  ${innerHtml}
</body>
</html>`;

  showToast("Generating PDF...");
  const res = await fetch(`/api/pdf?name=${encodeURIComponent(fileNamePrefix)}`, {
    method: "POST",
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body: fullHtml
  });
  if (!res.ok) throw new Error("PDF export failed");
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileNamePrefix}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("PDF downloaded & saved to Reports folder!");
}

function printMonthlyReport() {
  document.body.classList.remove("printing-doc");
  switchTab("report");
  renderReport();
  const prevTitle = document.title;
  const periodSlug = selectedMonth === "all" ? "All-Time" : selectedMonth;
  document.title = `${state.settings.companyName || "VH-Engineering"}_Monthly-Report_${periodSlug}`;
  setTimeout(() => {
    window.print();
    document.title = prevTitle;
  }, 150);
}

async function downloadMonthlyPdf() {
  switchTab("report");
  renderReport();
  if (!desktopMode) {
    printMonthlyReport();
    return;
  }
  const periodSlug = selectedMonth === "all" ? "All-Time" : selectedMonth;
  const reportEl = document.getElementById("printableReport");
  try {
    await exportHtmlElementToPdf(reportEl.outerHTML, `VH-Engineering-Report-${periodSlug}`);
  } catch {
    printMonthlyReport();
  }
}

function openReportsFolder() {
  if (!desktopMode) return;
  fetch("/api/open-reports", { method: "POST" }).catch(() => {});
}

// CSV Export
function exportCsv(kind) {
  let headers = [];
  let rows = [];
  if (kind === "jobs") {
    headers = ["Date", "Work Description", "Customer", "Phone", "Status", "Job Price", "Paid", "Balance", "Notes"];
    rows = state.jobs.filter((j) => matchesMonth(j.date)).map((j) => {
      const price = Number(j.price) || 0;
      const paid = getJobPaidTotal(j.id);
      return [j.date, j.title, j.customer || "", j.phone || "", j.status, price.toFixed(2), paid.toFixed(2), Math.max(0, price - paid).toFixed(2), j.notes || ""];
    });
  } else if (kind === "income") {
    headers = ["Date", "Description", "Customer", "Method", "Amount", "Notes"];
    rows = state.income.filter((i) => matchesMonth(i.date)).map((i) => [
      i.date, i.description, i.customer || "", i.method || "Cash", (Number(i.amount) || 0).toFixed(2), i.notes || ""
    ]);
  } else if (kind === "expenses") {
    headers = ["Date", "Description", "Category", "Method", "Amount", "Notes"];
    rows = state.expenses.filter((e) => matchesMonth(e.date)).map((e) => [
      e.date, e.description, e.category || "Other", e.method || "Cash", (Number(e.amount) || 0).toFixed(2), e.notes || ""
    ]);
  } else if (kind === "home") {
    headers = ["Date", "Description", "Given To", "Method", "Amount", "Notes"];
    rows = state.homeDeposits.filter((h) => matchesMonth(h.date)).map((h) => [
      h.date, h.description, h.recipient || "", h.method || "Cash", (Number(h.amount) || 0).toFixed(2), h.notes || ""
    ]);
  }

  const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const csvContent = "\uFEFF" + [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
  downloadBlob(csvContent, `VH-Engineering_${kind}_${selectedMonth}.csv`, "text/csv;charset=utf-8;");
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportBackupJson() {
  const json = JSON.stringify(state, null, 2);
  downloadBlob(json, `VH-Engineering-Backup-${getTodayStr()}.json`, "application/json");
  showToast("Backup downloaded.");
}

function loadSampleData() {
  if ((state.jobs.length || state.income.length || state.expenses.length || state.homeDeposits.length) &&
      !confirm("Add sample data to your current records?")) {
    return;
  }
  const m = selectedMonth === "all" ? getCurrentMonthStr() : selectedMonth;
  const j1 = uid("job");
  const j2 = uid("job");

  state.jobs.push(
    { id: j1, date: `${m}-03`, title: "Box Bar Main Gate Fabrication", customer: "Mr. Kamal Perera", phone: "077 245 8890", price: 145000, status: "Completed", notes: "16ft sliding gate" },
    { id: j2, date: `${m}-10`, title: "3-Phase Motor Rewinding", customer: "Lanka Rice Mill", phone: "071 554 1122", price: 38500, status: "Completed", notes: "" }
  );
  state.income.push(
    { id: uid("inc"), date: `${m}-03`, jobId: j1, description: "Advance — Main Gate", customer: "Mr. Kamal Perera", method: "Cash", amount: 75000, notes: "" },
    { id: uid("inc"), date: `${m}-08`, jobId: j1, description: "Final payment — Main Gate", customer: "Mr. Kamal Perera", method: "Bank Transfer", amount: 70000, notes: "" },
    { id: uid("inc"), date: `${m}-11`, jobId: j2, description: "Motor rewinding payment", customer: "Lanka Rice Mill", method: "Cash", amount: 38500, notes: "" }
  );
  state.expenses.push(
    { id: uid("exp"), date: `${m}-02`, description: "Steel Box Bars & Welding Rods", category: "Materials & Parts", method: "Cash", amount: 64200, notes: "" },
    { id: uid("exp"), date: `${m}-12`, description: "Worker Wages", category: "Labor / Salaries", method: "Cash", amount: 32000, notes: "" }
  );
  state.homeDeposits.push(
    { id: uid("home"), date: `${m}-15`, description: "Home Monthly Deposit", recipient: "Home", method: "Cash", amount: 35000, notes: "" }
  );
  state.docs.push({
    id: uid("doc"),
    type: "Quotation",
    number: nextDocNumber("Quotation"),
    date: `${m}-16`,
    dueDate: `${m}-30`,
    customer: "Sunil Hardware",
    phone: "076 882 3401",
    address: "Kandy Road",
    status: "Sent",
    discount: 2000,
    paid: 0,
    notes: "50% advance required to begin work.",
    items: [
      { description: "Factory Roof Truss Fabrication", qty: 1, unitPrice: 75000 },
      { description: "Site Welding & Installation", qty: 1, unitPrice: 19000 }
    ]
  });

  saveState();
  renderAll();
  showToast("Sample data loaded.");
}

function clearAllData() {
  if (!confirm("Delete ALL records?")) return;
  const keepSettings = { ...state.settings };
  state = getDefaultData();
  state.settings = keepSettings;
  saveState();
  renderAll();
  showToast("All records cleared.");
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  const monthInput = document.getElementById("monthFilter");
  monthInput.value = selectedMonth;
  monthInput.addEventListener("change", () => {
    if (monthInput.value) {
      selectedMonth = monthInput.value;
      renderAll();
    }
  });

  document.getElementById("allMonthsBtn").addEventListener("click", () => {
    selectedMonth = selectedMonth === "all" ? (monthInput.value || getCurrentMonthStr()) : "all";
    renderAll();
  });

  document.getElementById("quickPdfBtn").addEventListener("click", downloadMonthlyPdf);

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("langEnBtn").addEventListener("click", () => {
    state.settings.lang = "en";
    saveState();
    applyLanguage();
    renderAll();
  });
  document.getElementById("langSiBtn").addEventListener("click", () => {
    state.settings.lang = "si";
    saveState();
    applyLanguage();
    renderAll();
  });

  document.getElementById("jobSearch").addEventListener("input", renderJobsTable);
  document.getElementById("jobStatusFilter").addEventListener("change", renderJobsTable);
  document.getElementById("incomeSearch").addEventListener("input", renderIncomeTable);
  document.getElementById("expenseSearch").addEventListener("input", renderExpensesTable);
  document.getElementById("expenseCatFilter").addEventListener("change", renderExpensesTable);
  document.getElementById("homeSearch").addEventListener("input", renderHomeTable);
  document.getElementById("docSearch").addEventListener("input", renderDocsTable);
  document.getElementById("docTypeFilter").addEventListener("change", renderDocsTable);

  document.getElementById("docType").addEventListener("change", (e) => {
    if (!document.getElementById("docId").value) {
      document.getElementById("docNumber").value = nextDocNumber(e.target.value);
    }
  });
  document.getElementById("docDiscount").addEventListener("input", updateDocTotalPreview);

  document.getElementById("incomeJobId").addEventListener("change", (e) => {
    const j = state.jobs.find((item) => item.id === e.target.value);
    if (j) {
      if (!document.getElementById("incomeCustomer").value) document.getElementById("incomeCustomer").value = j.customer || "";
      if (!document.getElementById("incomeDesc").value) document.getElementById("incomeDesc").value = j.title;
    }
  });

  document.getElementById("jobForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("jobId").value;
    const payload = {
      id: id || uid("job"),
      date: document.getElementById("jobDate").value,
      status: document.getElementById("jobStatus").value,
      title: document.getElementById("jobTitle").value.trim(),
      customer: document.getElementById("jobCustomer").value.trim(),
      phone: document.getElementById("jobPhone").value.trim(),
      price: parseFloat(document.getElementById("jobPrice").value) || 0,
      notes: document.getElementById("jobNotes").value.trim()
    };
    state.jobs = id ? state.jobs.map((j) => (j.id === id ? payload : j)) : [...state.jobs, payload];
    saveState();
    closeModal("jobModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("incomeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("incomeId").value;
    const payload = {
      id: id || uid("inc"),
      date: document.getElementById("incomeDate").value,
      method: document.getElementById("incomeMethod").value,
      jobId: document.getElementById("incomeJobId").value,
      description: document.getElementById("incomeDesc").value.trim(),
      customer: document.getElementById("incomeCustomer").value.trim(),
      amount: parseFloat(document.getElementById("incomeAmount").value) || 0,
      notes: document.getElementById("incomeNotes").value.trim()
    };
    state.income = id ? state.income.map((i) => (i.id === id ? payload : i)) : [...state.income, payload];
    saveState();
    closeModal("incomeModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("expenseId").value;
    const payload = {
      id: id || uid("exp"),
      date: document.getElementById("expenseDate").value,
      method: document.getElementById("expenseMethod").value,
      description: document.getElementById("expenseDesc").value.trim(),
      category: document.getElementById("expenseCategory").value,
      amount: parseFloat(document.getElementById("expenseAmount").value) || 0,
      notes: document.getElementById("expenseNotes").value.trim()
    };
    state.expenses = id ? state.expenses.map((x) => (x.id === id ? payload : x)) : [...state.expenses, payload];
    saveState();
    closeModal("expenseModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("homeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("homeId").value;
    const payload = {
      id: id || uid("home"),
      date: document.getElementById("homeDate").value,
      method: document.getElementById("homeMethod").value,
      description: document.getElementById("homeDesc").value.trim(),
      recipient: document.getElementById("homeRecipient").value.trim(),
      amount: parseFloat(document.getElementById("homeAmount").value) || 0,
      notes: document.getElementById("homeNotes").value.trim()
    };
    state.homeDeposits = id ? state.homeDeposits.map((h) => (h.id === id ? payload : h)) : [...state.homeDeposits, payload];
    saveState();
    closeModal("homeModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("docForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("docId").value;
    const items = [];
    document.querySelectorAll("#docItemsContainer .doc-item-row").forEach((row) => {
      const desc = row.querySelector(".di-desc").value.trim();
      const qty = parseFloat(row.querySelector(".di-qty").value) || 0;
      const unitPrice = parseFloat(row.querySelector(".di-price").value) || 0;
      if (desc) items.push({ description: desc, qty, unitPrice });
    });

    const payload = {
      id: id || uid("doc"),
      type: document.getElementById("docType").value,
      number: document.getElementById("docNumber").value.trim(),
      status: document.getElementById("docStatus").value,
      date: document.getElementById("docDate").value,
      dueDate: document.getElementById("docDueDate").value,
      customer: document.getElementById("docCustomer").value.trim(),
      phone: document.getElementById("docPhone").value.trim(),
      address: document.getElementById("docAddress").value.trim(),
      discount: parseFloat(document.getElementById("docDiscount").value) || 0,
      paid: parseFloat(document.getElementById("docPaid").value) || 0,
      notes: document.getElementById("docNotes").value.trim(),
      items
    };
    state.docs = id ? state.docs.map((d) => (d.id === id ? payload : d)) : [...state.docs, payload];
    saveState();
    closeModal("docModal");
    switchTab("docs");
    renderDocPreview(payload.id);
    showToast("Saved!");
  });

  document.getElementById("settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.settings.companyName = document.getElementById("settingCompanyName").value.trim() || "VH Engineering";
    state.settings.tagline = document.getElementById("settingTagline").value.trim();
    state.settings.address = document.getElementById("settingAddress").value.trim();
    state.settings.phone = document.getElementById("settingPhone").value.trim();
    state.settings.currency = document.getElementById("settingCurrency").value.trim() || "Rs.";
    state.settings.bankDetails = document.getElementById("settingBankDetails").value.trim();
    saveState();
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("restoreFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.jobs) || !Array.isArray(parsed.income) || !Array.isArray(parsed.expenses)) {
          throw new Error("Invalid backup format");
        }
        state = normalizeState(parsed);
        saveState();
        applyLanguage();
        renderAll();
        showToast("Backup restored!");
      } catch {
        alert("Invalid backup JSON file.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
    }
  });

  applyLanguage();
  renderAll();
  syncFromServer(true);

  // Auto-sync every 4 seconds so Mobile and PC stay updated
  setInterval(() => {
    const anyModalOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
    if (!anyModalOpen && desktopMode) {
      syncFromServer(false);
    }
  }, 4000);
});
