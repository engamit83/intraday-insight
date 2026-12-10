@echo off
rem V0.1 tasks v3 (10 Dec 20:2x): v2 failed - a LOGON trigger needs admin rights. v3 = no admin needed:
rem  - both tasks from XML: daily trigger + StartWhenAvailable (missed start runs as soon as the laptop is on) + runs on battery
rem  - start at logon via the user's Startup folder (V0.1-start.vbs = copy of run-v01-hidden.vbs; single-instance guard prevents duplicates)
rem Undo: uninstall-v01-task.bat + uninstall-v01-rss.bat + delete "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\V0.1-start.vbs"
cd /d "%~dp0"
echo ==== install v3 %date% %time% > app\logs\install-v3.log
schtasks /Create /TN "V0.1-Supervisor" /XML "%~dp0v01-supervisor-task-v3.xml" /F >> app\logs\install-v3.log 2>&1
schtasks /Create /TN "V0.1-RSS-Night" /XML "%~dp0v01-rss-task-v3.xml" /F >> app\logs\install-v3.log 2>&1
copy /Y "%~dp0run-v01-hidden.vbs" "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\V0.1-start.vbs" >> app\logs\install-v3.log 2>&1
schtasks /Run /TN "V0.1-RSS-Night" >> app\logs\install-v3.log 2>&1
schtasks /Query /TN "V0.1-Supervisor" /V /FO LIST >> app\logs\install-v3.log 2>&1
schtasks /Query /TN "V0.1-RSS-Night" /V /FO LIST >> app\logs\install-v3.log 2>&1
dir "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup" >> app\logs\install-v3.log 2>&1
echo ==== end %date% %time% >> app\logs\install-v3.log
