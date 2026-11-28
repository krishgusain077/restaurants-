@echo off
title Apex Restaurant — Dev Server
echo.
echo  =========================================
echo   Apex Restaurant India — React / Vite
echo  =========================================
echo.

cd /d "%~dp0INPUT_FILES\REACT_VITE_STARTER"

echo  Installing dependencies...
call npm install

echo.
echo  Starting dev server...
echo  Open: http://localhost:5173
echo.
call npm run dev
pause
