@echo off
rem V0.2: remove the scheduled task "V0.2-Live" (the live paper program stops starting). Files stay.
cd /d "%~dp0"
schtasks /Delete /TN "V0.2-Live" /F > logs\uninstall.log 2>&1
