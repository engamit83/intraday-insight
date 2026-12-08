@echo off
rem V0.2: download NSE announcements/board/results/bhav history for 2017-2021 (final exam data). Only adds files under D:\intraday\live-feed\data\history-news; finished files are skipped.
title V0.2 NSE history 2017-2021
cd /d D:\intraday\live-feed
echo start %date% %time% > D:\intraday\intraday-insight\v02\newshist-2017-21.log
node news-history.mjs 2017-01-01 2021-12-31 >> D:\intraday\intraday-insight\v02\newshist-2017-21.log 2>&1
echo end %date% %time% exit %errorlevel% >> D:\intraday\intraday-insight\v02\newshist-2017-21.log
