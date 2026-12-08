# CreditEye Windows Desktop

This repository packages the supplied CreditEye HTML app as a Windows desktop installer using Electron.

## Build on GitHub
1. Open the **Actions** tab.
2. Select **Build CreditEye Windows EXE** and choose **Run workflow**, or push a commit to `main`.
3. When the run finishes, open it and download the `CreditEye-Windows-Installer` artifact.
4. Extract the downloaded ZIP and run `CreditEye-Setup-1.0.0.exe`.

## Local development
- Install Node.js 22 or later.
- Run `npm install`
- Run `npm start`

## Notes
- Existing browser localStorage behavior remains local to that Windows user profile/device; this package does not add cloud sync or a shared database.
- Online maps, address lookup, external fonts and other CDN resources need internet access.
