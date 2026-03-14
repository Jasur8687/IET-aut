@echo off
setlocal

echo [RESET] Cleaning server data...
if exist "server\database.json" (
  del /f /q "server\database.json"
  echo [RESET] Deleted server\database.json
) else (
  echo [RESET] server\database.json not found
)

echo.
echo [NOTE] To fully reset browser-stored data:
echo   1) Open the app in the browser
echo   2) DevTools -> Application
echo   3) Clear IndexedDB and LocalStorage for this site
echo.
echo Done.

endlocal
