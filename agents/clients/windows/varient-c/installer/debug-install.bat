@echo off
echo Installing Windguard Agent with Verbose Logging...
echo Log Path: "D:\Cache temp\temp\windguard-fan-control\dev\windguard-dev\agents\clients\windows\varient-c\logs\install_full.log"

msiexec /i "bin\x64\Release\WindguardAgent.msi" /l*v "D:\Cache temp\temp\windguard-fan-control\dev\windguard-dev\agents\clients\windows\varient-c\logs\install_full.log"

if %errorlevel% neq 0 (
    echo Installation failed with error code %errorlevel%
    pause
) else (
    echo Installation completed.
    pause
)
