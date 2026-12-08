@echo off
rem V0.2 live paper program (V2-A). Started hidden by the scheduled task "V0.2-Live" every 10 min 09:05-15:25; a running copy makes later starts exit at once.
cd /d "%~dp0"
if not exist logs mkdir logs
node v02-live.mjs live >> logs\console-live.log 2>&1
