@echo off

start cmd /k "cd /d my-app && npm run start"
start cmd /k "cd /d my-app\server && node server.js"