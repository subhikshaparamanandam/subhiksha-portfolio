@echo off
echo Initializing Git repository...
git init
git add .
git commit -m "Initial commit - Digital Constellation Portfolio"
git branch -M main
git remote add origin https://github.com/subhikshaparamanandam/subhiksha-portfolio.git
git push -u origin main
echo.
echo If the above commands failed, please ensure Git is installed and you are logged in.
pause
