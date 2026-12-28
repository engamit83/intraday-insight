@echo off
title V04-S1-JAN-FINAL-WEEK
rem V0.4: final week of Dec (22-28 Dec) uses the JAN contract (A3). Step 1 last-candle download, step 2 S1 FINAL past test. Read only, no orders.
cd /d %~dp0
node s1-1529-download.mjs --expiry=2027-01-25 --from=2026-12-10 --to=2026-12-28
node s1-past.mjs --expiry=2027-01-25 --prev-expiry=2026-12-21
echo.
echo Done - press any key to close.
pause >nul
