@echo off
setlocal DisableDelayedExpansion
where.exe node.exe >nul 2>&1
if errorlevel 1 (
  echo Please install Node.js and try again.
  pause
  exit /b 1
)
node.exe "%~dp0preview.cjs" --open
if errorlevel 1 pause
