@echo off
setlocal EnableExtensions EnableDelayedExpansion

REM BuildControl Companion - GitHub + Vercel deployment helper for Windows
REM Run this from the project root folder.

set REPO_OWNER=kajdep
set REPO_NAME=buildcontrol-companion
set VERCEL_SCOPE=kajalftan-2707s-projects
set BRANCH=main

where git >nul 2>nul
if errorlevel 1 (
  echo ERROR: Git is not installed or not on PATH.
  echo Install Git for Windows, then run this file again.
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not on PATH.
  echo Install Node.js LTS, then run this file again.
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm is not installed or not on PATH.
  exit /b 1
)

where gh >nul 2>nul
if errorlevel 1 (
  echo GitHub CLI not found. Trying winget install...
  winget install --id GitHub.cli -e --source winget
  if errorlevel 1 (
    echo ERROR: Could not install GitHub CLI automatically.
    echo Install GitHub CLI from https://cli.github.com/ then run this file again.
    exit /b 1
  )
)

echo.
echo Installing dependencies...
call npm install
if errorlevel 1 exit /b 1

echo.
echo Running production build check...
call npm run build
if errorlevel 1 exit /b 1

echo.
echo Checking GitHub authentication...
gh auth status >nul 2>nul
if errorlevel 1 (
  gh auth login --hostname github.com --web
  if errorlevel 1 exit /b 1
)

echo.
echo Initialising git repository if needed...
if not exist .git (
  git init
)

git branch -M %BRANCH%
git add .
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Initial BuildControl Companion MVP"
) else (
  echo No uncommitted file changes to commit.
)

echo.
echo Creating or using GitHub repository %REPO_OWNER%/%REPO_NAME%...
gh repo view %REPO_OWNER%/%REPO_NAME% >nul 2>nul
if errorlevel 1 (
  gh repo create %REPO_OWNER%/%REPO_NAME% --private --source=. --remote=origin --push
  if errorlevel 1 exit /b 1
) else (
  git remote get-url origin >nul 2>nul
  if errorlevel 1 git remote add origin https://github.com/%REPO_OWNER%/%REPO_NAME%.git
  git push -u origin %BRANCH%
  if errorlevel 1 exit /b 1
)

echo.
echo Deploying to Vercel production...
call npx --yes vercel@latest --prod --yes --scope %VERCEL_SCOPE%
if errorlevel 1 (
  echo.
  echo Vercel deployment failed. If this is your first Vercel CLI use on this machine, run:
  echo   npx vercel@latest login
  echo then run this BAT again.
  exit /b 1
)

echo.
echo Done. The GitHub repo and Vercel production deployment should now be live.
endlocal
