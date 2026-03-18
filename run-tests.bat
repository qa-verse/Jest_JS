@echo off
REM Batch file to run tests without PowerShell execution policy issues
cd /d "%~dp0"
call npm run test:integration %*

