@echo off
cd /d "%~dp0"
echo Starting the portfolio dev server...
if not exist node_modules (
  echo Installing dependencies first...
  call npm install
)
call npm run dev -- --open
pause
