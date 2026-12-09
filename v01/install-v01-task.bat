@echo off
rem V0.1 install (9 Dec): Windows task "V0.1-Supervisor" DAILY 08:15, repeat every 15 min until 16:15 (hidden window).
rem Each run starts V0.1's supervisor only if it is not already running (heartbeat guard in run-v01.mjs) -> V0.1 starts every morning by itself
rem and is restarted within 15 min if it ever stops. No open black window needed. PAPER ONLY, V0 untouched. Undo: uninstall-v01-task.bat
cd /d "%~dp0"
if not exist app\logs mkdir app\logs
echo ==== install %date% %time% > app\logs\install.log
node -v >> app\logs\install.log 2>&1
node --check app\run-v01.mjs >> app\logs\install.log 2>&1 && echo run-v01.mjs syntax OK >> app\logs\install.log
schtasks /Create /TN "V0.1-Supervisor" /TR "wscript.exe \"D:\intraday\intraday-insight\v01\run-v01-hidden.vbs\"" /SC DAILY /ST 08:15 /RI 15 /DU 0008:00 /F >> app\logs\install.log 2>&1
schtasks /Run /TN "V0.1-Supervisor" >> app\logs\install.log 2>&1
schtasks /Query /TN "V0.1-Supervisor" /V /FO LIST >> app\logs\install.log 2>&1
echo ==== end %date% %time% >> app\logs\install.log
