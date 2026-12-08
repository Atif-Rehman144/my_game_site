# Decisions

## Machine setup (2026-12-08)

Environment: Windows 11 Home (10.0.26300), ARM64, PowerShell 5.1. Package manager: winget.

| Tool    | Status before setup | Action                                                        | Version now          |
|---------|---------------------|---------------------------------------------------------------|----------------------|
| Git     | Already installed   | None                                                          | 2.56.0.windows.4     |
| Node.js | Missing             | `winget install --id OpenJS.NodeJS.LTS -e` (arm64 MSI)        | v26.14.0 (LTS)       |
| npm     | Missing             | Ships with Node.js                                            | 11.21.3              |
| Java    | Not checked         | Not needed for this project                                   | n/a                  |

Notes:
- Node is installed at `C:\Program Files\nodejs`. Terminals that were already open before the install need to be restarted to pick up the new PATH.
- No global Git user.name/user.email was configured. A project-local identity (`git config --local`) was set for this repo only, using the GitHub account name `Atif-Rehman144`.
- Repo: local folder `d:\my_game` initialized on branch `main`, remote `origin` = https://github.com/Atif-Rehman144/my_game_site.git (private; was empty at setup). GitHub auth is handled by Git Credential Manager.
- Playwright's Chromium (`npx playwright install chromium`) will be installed when testing begins and recorded here.
