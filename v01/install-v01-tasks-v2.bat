@echo off
rem V0.1 tasks v2 (10 Dec): both tasks now ALSO start at Windows logon and catch up when the laptop was off at the scheduled time
rem (StartWhenAvailable). V0.1-Supervisor: logon + daily 08:15 every 15 min for 8 h. V0.1-RSS-Night: logon + daily 15:30 every 10 min to 09:00.
rem Single-instance guard in run-v01.mjs prevents a second supervisor. Undo: uninstall-v01-task.bat + uninstall-v01-rss.bat
cd /d "%~dp0"
echo ==== install v2 %date% %time% > app\logs\install-v2.log
schtasks /Create /TN "V0.1-Supervisor" /XML "%~dp0v01-supervisor-task.xml" /F >> app\logs\install-v2.log 2>&1
schtasks /Create /TN "V0.1-RSS-Night" /XML "%~dp0v01-rss-task.xml" /F >> app\logs\install-v2.log 2>&1
schtasks /Run /TN "V0.1-Supervisor" >> app\logs\install-v2.log 2>&1
schtasks /Run /TN "V0.1-RSS-Night" >> app\logs\install-v2.log 2>&1
schtasks /Query /TN "V0.1-Supervisor" /V /FO LIST >> app\logs\install-v2.log 2>&1
schtasks /Query /TN "V0.1-RSS-Night" /V /FO LIST >> app\logs\install-v2.log 2>&1
echo ==== end %date% %time% >> app\logs\install-v2.log
