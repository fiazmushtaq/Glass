# Shesha Aluminum POS — Phase 1: Foundation

Offline-first Windows desktop app for a Shesha/Aluminum/Hardware shop.
Electron + React + TypeScript + SQLite. No internet required to run.

## What's built in this phase

- Electron shell (main + preload, secure IPC bridge, `contextIsolation` on)
- SQLite database with a migration runner (`electron/db/migrations/*.sql`)
- Local data folder layout, kept **outside** the install directory:
  `%AppData%\SheshaAluminumPOS\` → `database/`, `backups/`, `invoices/`,
  `receipts/`, `exports/`, `logos/`, `attachments/`
- First-run setup wizard (business name + admin account)
- PIN-based offline login (scrypt-hashed, no plaintext, no internet)
- Audit log wired in from day one (login, admin creation)
- Settings page (business profile) + manual backup button
- Sidebar navigation shell for every module in the blueprint (locked until
  their phase is built, so you can see the whole map)
- Windows installer config (`electron-builder`, NSIS) ready to build

## Not built yet (next phases, per your own phase plan)

Phase 2 Business Setup (categories/units/products/customers/suppliers) →
Phase 3 Inventory → Phase 4 POS → Phase 5 Ledger → Phase 6 Finance →
Phase 7 Documents/Printing → Phase 8 Reports → Phase 9 Roles/Permissions →
Phase 10 Auto-backup/Restore → Phase 11 Testing → Phase 12 Production polish.

Tell me which phase to build next and I'll keep going in this same project.

## Running it during development

Requires [Node.js 20 LTS](https://nodejs.org) installed on your PC.

```bash
npm install
npm run dev            # terminal 1: starts the Vite dev server
npm run dev:electron   # terminal 2: launches the Electron window
```

## Building the actual Windows `Setup.exe`

This step **must** run on a Windows machine (or the cloud option below) —
it can't be produced from Claude's Linux sandbox. Pick whichever is easier:

### Option A — On your own Windows PC
```bash
npm install
npm run build:win
```
The installer appears in `release\Shesha Aluminum POS Setup 1.0.0.exe`.

### Option B — Cloud build, no Windows PC needed
This repo includes `.github/workflows/build-windows.yml`. If you push this
project to a (free) GitHub repository:
1. GitHub Actions spins up a real Windows machine automatically.
2. It runs `npm run build:win` for you.
3. Download the finished `.exe` from the workflow's "Artifacts" section.

Either way, the source code I write is identical — this only changes *where*
the final compile happens.

## Data location & backups

The database is never touched by app updates/uninstalls because it lives in
`%AppData%\SheshaAluminumPOS\`, not in `Program Files`. Use **Settings → Backup
Now** to copy `business.db` into the `backups\` folder. Automatic scheduled
backups arrive in Phase 10.
