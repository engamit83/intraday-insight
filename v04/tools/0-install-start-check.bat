@echo off
title V04-INSTALL
rem 1) start check task (undo: v04\app\uninstall-start-check.bat) 2) old-days test once, Mon 4 Jan 15:45 (undo: schtasks /delete /f /tn V04-OldDays-Once) 3) tests without starting anything. No orders.
cd /d %~dp0..\app
set L=..\data\live\start-check-install.txt
schtasks /create /f /tn "V04-Start-Check" /xml "%~dp0..\app\start-check-task.xml" > %L% 2>&1
schtasks /query /tn "V04-Start-Check" >> %L% 2>&1
schtasks /create /f /tn "V04-OldDays-Once" /xml "%~dp0old-days-once.xml" >> %L% 2>&1
schtasks /query /tn "V04-OldDays-Once" >> %L% 2>&1
node start-check.mjs --selftest >> %L% 2>&1
node start-check.mjs --dry >> %L% 2>&1
