@echo off
chcp 65001 >nul
setlocal EnableExtensions DisableDelayedExpansion
pushd "%~dp0" || exit /b 1
where.exe node.exe >nul 2>&1
if errorlevel 1 goto missing_node
if not exist "node_modules\astro\package.json" goto install
if not exist "node_modules\yaml\package.json" goto install
if not exist "node_modules\sharp\package.json" goto install
if not exist "node_modules\typescript\package.json" goto install
goto launch

:install
echo Installing blog dependencies...
call npm.cmd ci
if errorlevel 1 goto failed

:launch
node "scripts\console\server.mjs"
if errorlevel 1 goto failed
popd
exit /b 0

:missing_node
echo Please install Node.js 24 LTS, then open Start.bat again.
goto failed

:failed
echo Blog console stopped. Review the error above.
pause
popd
exit /b 1
