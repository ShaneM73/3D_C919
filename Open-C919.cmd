@echo off
setlocal
set "HTML=%~dp0C919-3D-Study.html"
if not exist "%HTML%" (
  echo C919-3D-Study.html was not found next to this launcher.
  pause
  exit /b 1
)

rem Open the self-contained viewer in a real browser window.
rem Do not use an editor/preview pane: those often disable JavaScript.
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" --new-window "%HTML%"
  exit /b 0
)
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" --new-window "%HTML%"
  exit /b 0
)
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --new-window "%HTML%"
  exit /b 0
)
if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --new-window "%HTML%"
  exit /b 0
)

start "" "%HTML%"
