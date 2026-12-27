@echo off
rem V0.4 S1 live option recorder + paper trader (PAPER ONLY, no orders). Started by the Windows task V04-S1-Live (Mon-Fri 08:50).
cd /d %~dp0
if not exist ..\data\live mkdir ..\data\live
node s1-live.mjs >> ..\data\live\console.log 2>&1
