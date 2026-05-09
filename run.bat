@echo off
setlocal enabledelayedexpansion

set "PROJECT_DIR=%~dp0"
set "FOUND_HTML=0"

echo ---------------------------------------
echo Launching all HTML files in:
echo %PROJECT_DIR%
echo ---------------------------------------

for %%F in ("%PROJECT_DIR%*.html") do (
  if exist "%%~fF" (
    set "FOUND_HTML=1"
    echo Opening %%~nxF
    start "" "%%~fF"
  )
)

if "%FOUND_HTML%"=="0" (
  echo No HTML files found in this folder.
  pause
  exit /b 1
)

echo.
echo Done. All available HTML files were opened.
exit /b 0
