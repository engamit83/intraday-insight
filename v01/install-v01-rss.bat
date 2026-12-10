@echo off
rem V0.1 night RSS recorder (9 Dec, V-events-2): Windows task "V0.1-RSS-Night" DAILY 15:30, every 10 min for 17h30 (to 09:00 next day), hidden.
rem Each run = one poll of NSE's archive RSS -> v01\app\data\rss-night-DATE.jsonl (record only). Undo: uninstall-v01-rss.bat
cd /d "%~dp0"
echo ==== install rss %date% %time% > app\logs\install-rss.log
node --check app\alpha1\rss-night.mjs >> app\logs\install-rss.log 2>&1 && echo rss-night.mjs syntax OK >> app\logs\install-rss.log
schtasks /Create /TN "V0.1-RSS-Night" /TR "wscript.exe \"D:\intraday\intraday-insight\v01\run-rss-night-hidden.vbs\"" /SC DAILY /ST 15:30 /RI 10 /DU 0017:30 /F >> app\logs\install-rss.log 2>&1
schtasks /Run /TN "V0.1-RSS-Night" >> app\logs\install-rss.log 2>&1
schtasks /Query /TN "V0.1-RSS-Night" /V /FO LIST >> app\logs\install-rss.log 2>&1
echo ==== end %date% %time% >> app\logs\install-rss.log
