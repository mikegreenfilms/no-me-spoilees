@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Falta Node.js. Bajalo de https://nodejs.org e instalalo. & pause & exit /b)
if not exist node_modules call npm install --omit=dev
node herramientas\publico.mjs
pause
