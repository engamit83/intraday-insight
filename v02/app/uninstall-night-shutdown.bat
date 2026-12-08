@echo off
rem Remove the "Night-Shutdown" task (laptop will no longer shut down by itself at night).
cd /d "%~dp0"
schtasks /Delete /TN "Night-Shutdown" /F > logs\uninstall-night.log 2>&1
