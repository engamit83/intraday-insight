@echo off
title V04-S1-PAST-ALL-TESTS
rem V0.4: all rules under test on past trades, main + background. Local files only, no network, no orders.
cd /d %~dp0
node s1-past-all-tests.mjs
echo.
echo Done - press any key to close.
pause >nul
