@echo off
REM setup-watchdog-late.bat - run ONCE, outside 09:00-15:30. Makes the 5-minute feed check also start when the laptop is switched on late.
REM Undo: double-click setup-watchdog-before-late.bat. Result: logs\setup-watchdog-late.txt
cd /d "%~dp0"
if not exist logs mkdir logs
echo Working, about 3 minutes. This window closes by itself.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0setup-watchdog-late.ps1" > logs\setup-watchdog-late.txt 2>&1
type logs\setup-watchdog-late.txt
timeout /t 5 >nul
