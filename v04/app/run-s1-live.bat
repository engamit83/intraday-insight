@echo off
rem V0.4 S1 live option recorder + paper trader (PAPER ONLY, no orders). Started by the Windows task V04-S1-Live (Mon-Fri 08:50).
cd /d %~dp0
if not exist ..\data\live mkdir ..\data\live
rem Full-day option recorder (Amit 29 Dec 17:19): separate program, records 09:39:50-15:30, no orders. Undo = delete the next line.
if exist day-recorder.mjs start "" /b cmd /c "node day-recorder.mjs >> ..\data\live\day-recorder-console.log 2>&1"
node s1-live.mjs >> ..\data\live\console.log 2>&1
rem The 10 locked rules (v04\RULES.md) on this morning's ticks -> r10-report-DAY.txt. No orders. Undo = delete the next line.
node s1-rules10.mjs >> ..\data\live\rules10-console.log 2>&1
