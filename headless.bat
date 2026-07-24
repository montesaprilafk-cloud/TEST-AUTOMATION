@echo off
setlocal

REM Prompt for the spec file to run
set /p "specFile=Enter the spec file path or name (or type 'ALL' to run all tests): "

REM Check if the user wants to run all tests
if /i "%specFile%" == "ALL" (
    echo Running all Cypress test files...
    node scripts\run-cypress-with-report.js ALL
    exit /b 0
)

REM If no spec file is provided, print an error and exit
if "%specFile%" == "" (
    echo No spec file provided. Exiting...
    exit /b 1
)

REM Run Cypress with the spec directly (runner handles path resolution)
node scripts\run-cypress-with-report.js --spec "%specFile%"
