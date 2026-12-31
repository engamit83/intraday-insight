@echo off
title V04-EVENING-31-DEC
rem 1) installs the start check (undo: v04\app\uninstall-start-check.bat) 2) tests it without starting anything 3) 10-rules test on old days + candle check. Prices only, no orders.
cd /d %~dp0..\app
schtasks /create /f /tn "V04-Start-Check" /xml "%~dp0..\app\start-check-task.xml" > ..\data\live\start-check-install.txt 2>&1
schtasks /query /tn "V04-Start-Check" >> ..\data\live\start-check-install.txt 2>&1
node start-check.mjs --selftest >> ..\data\live\start-check-install.txt 2>&1
node start-check.mjs --dry
call ..\tools\r10-past.bat
