@echo off
powershell -NoProfile -Command "$s = (New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop') + '\VH Engineering.lnk'); $s.TargetPath = '%~dp0VH Engineering.exe'; $s.WorkingDirectory = '%~dp0'; $s.IconLocation = '%~dp0app.ico'; $s.Save()"
echo Desktop shortcut created!
pause
