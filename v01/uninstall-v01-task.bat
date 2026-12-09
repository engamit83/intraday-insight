@echo off
rem Remove the "V0.1-Supervisor" task (V0.1 then runs only from start-v01.bat again).
cd /d "%~dp0"
schtasks /Delete /TN "V0.1-Supervisor" /F > app\logs\uninstall.log 2>&1
