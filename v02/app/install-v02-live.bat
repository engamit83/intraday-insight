@echo off
rem V0.2 install (v2, 8 Dec 23:2x): 1) self-test  2) task "V0.2-Live" DAILY 09:05, repeat every 10 min for 6h20m (hidden)  3) task "Night-Shutdown" DAILY 22:00, every 15 min for 7h (hidden). Undo: uninstall-v02-live.bat / uninstall-night-shutdown.bat
cd /d "%~dp0"
if not exist logs mkdir logs
echo ==== install v2 %date% %time% > logs\install.log
node -v >> logs\install.log 2>&1
node v02-live.mjs replay 2026-12-08 >> logs\install.log 2>&1
schtasks /Create /TN "V0.2-Live" /TR "wscript.exe \"D:\intraday\intraday-insight\v02\app\run-hidden.vbs\"" /SC DAILY /ST 09:05 /RI 10 /DU 0006:20 /F >> logs\install.log 2>&1
schtasks /Create /TN "Night-Shutdown" /TR "wscript.exe \"D:\intraday\intraday-insight\night\night-run-hidden.vbs\"" /SC DAILY /ST 22:00 /RI 15 /DU 0007:00 /F >> logs\install.log 2>&1
schtasks /Query /TN "V0.2-Live" /V /FO LIST >> logs\install.log 2>&1
schtasks /Query /TN "Night-Shutdown" /V /FO LIST >> logs\install.log 2>&1
echo ==== end %date% %time% >> logs\install.log
