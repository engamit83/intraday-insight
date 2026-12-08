@echo off
rem V0.2: one-time install. 1) self-test on yesterday's recorded data  2) create the user scheduled task "V0.2-Live" (every 10 min 09:05-15:25, hidden). Undo: uninstall-v02-live.bat
cd /d "%~dp0"
if not exist logs mkdir logs
echo ==== install %date% %time% > logs\install.log
node -v >> logs\install.log 2>&1
node v02-live.mjs replay 2026-12-08 >> logs\install.log 2>&1
schtasks /Create /TN "V0.2-Live" /TR "wscript.exe \"D:\intraday\intraday-insight\v02\app\run-hidden.vbs\"" /SC MINUTE /MO 10 /ST 09:05 /ET 15:25 /F >> logs\install.log 2>&1
schtasks /Query /TN "V0.2-Live" /V /FO LIST >> logs\install.log 2>&1
echo ==== end %date% %time% >> logs\install.log
