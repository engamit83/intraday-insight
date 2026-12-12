@echo off
rem V0.1-Data (12 Dec 2026, Track C, Copilot R-019): research data downloads from the NSE archive host. No admin needed.
rem Writes only v01\discovery\data. Never runs 08:00-15:45 (Alpha #1 window). Undo: uninstall-v01-data.bat
cd /d "%~dp0"
if not exist discovery\data mkdir discovery\data
echo ==== install V0.1-Data %date% %time% > discovery\data\install-data.log
schtasks /Create /TN "V0.1-Data" /XML "%~dp0v01-data-task.xml" /F >> discovery\data\install-data.log 2>&1
schtasks /Run /TN "V0.1-Data" >> discovery\data\install-data.log 2>&1
schtasks /Query /TN "V0.1-Data" /V /FO LIST >> discovery\data\install-data.log 2>&1
echo ==== end %date% %time% >> discovery\data\install-data.log
