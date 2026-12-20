@echo off
cd /d "%~dp0"
if not exist "node_modules\.bin\next.cmd" (
    call npm.cmd ci
    if errorlevel 1 goto failed
)
echo Open http://127.0.0.1:3000 when ready. Keep this window open while editing.
call npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
if not errorlevel 1 exit /b 0
:failed
echo If the preview is already running, open http://127.0.0.1:3000
pause
exit /b 1
