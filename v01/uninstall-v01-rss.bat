@echo off
rem Remove the "V0.1-RSS-Night" task.
cd /d "%~dp0"
schtasks /Delete /TN "V0.1-RSS-Night" /F > app\logs\uninstall-rss.log 2>&1
