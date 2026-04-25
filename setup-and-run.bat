@echo off
setlocal
cd /d "%~dp0"
echo Installing BuildControl Companion dependencies...
call npm install
if errorlevel 1 goto fail
echo.
echo Starting local development server at http://localhost:3000
call npm run dev
exit /b 0
:fail
echo.
echo Installation failed. Check that Node.js LTS is installed, then run this file again.
exit /b 1
