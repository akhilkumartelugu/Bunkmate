# BunkMate — Attend Smart. Bunk Safe.
 
An attendance management and recovery simulator that helps college students track their attendance, calculate safe bunks, plan recovery, and predict future attendance — all in one place.
 
**Live app:** https://<your-username>.github.io/bunkmate/
 
---
 
## What is BunkMate?
 
BunkMate is a student-focused attendance tool. Instead of opening a calculator every time you want to know if you can skip a class, BunkMate tracks everything for you and answers the real question:
 
**"Can I bunk this class and still stay above my required percentage?"**
 
---
 
## How It Works
 
### 1. Create your account
Register with a username and password. Your data is saved per user, so multiple students can use BunkMate on the same device without mixing records. A show/hide toggle on the password field helps avoid typos.
 
### 2. Add your subjects
For each subject, enter:
- Subject name (with suggestions for common subjects)
- Required attendance percentage (e.g. 75%)
- Classes attended so far
- Classes conducted so far
- Classes cancelled (optional)
 
### 3. Record attendance
Each time a class happens, mark it as:
- **Present** — attended +1, conducted +1
- **Absent** — conducted +1 only
- **Cancelled** — cancelled +1 only (never affects your percentage)
 
You can record classes one by one, or use **Quick Mode** to update all subjects at once.
 
### 4. See your dashboard
The dashboard shows:
- Overall attendance percentage (total attended ÷ total conducted)
- Subject-wise attendance with progress bars
- Subjects below their required target (highlighted)
- Total safe bunks available across all subjects
- A visual chart comparing all subjects
 
The **bell icon** in the top bar shows how many subjects are below target. Open it to see recovery advice for each one and your recent activity.
 
### 5. Use the calculators
 
**Safe Bunk Calculator**
> "You can safely bunk 5 more classes while maintaining at least 75%."
 
It calculates the maximum number of classes you can miss without falling below your target.
 
**Recovery Calculator**
> "Attend the next 20 classes in a row to reach 75%."
 
For subjects where you're already below target, it calculates how many consecutive classes you need to attend to recover.
 
**Future Simulator**
Test any scenario:
- "What if I attend the next 10 classes?"
- "What if I miss the next 3 classes?"
- "What if I attend 5 and miss 2?"
 
See the predicted attendance before you decide.
 
### 6. Export, undo and manage
- **Export CSV** — download your full attendance report
- **Backup and import (JSON)** — save a full copy of your data and restore it on any device
- **Print / PDF** — print the current page, or save it as a PDF from the print dialog
- **Undo and redo** — step back and forward through up to 50 changes (`Ctrl+Z`, `Ctrl+Y`)
- **Version history** — see earlier versions of your data and restore any of them
- **Activity log** — a record of every present, absent, cancelled, edit, add and delete
- **Settings** — change your name, semester, default target, or clear all data
- **Delete my account** — removes your login and all of your data from this device
 
---
 
## Faster Ways to Get Around
 
- **Command palette** (`Ctrl+K` or `Cmd+K`) — type to jump to any page or subject, record attendance, undo, export, switch theme and more
- **Floating action button** (bottom-right) — quick access to Quick Mode, Present/Absent/Cancelled, the palette and back-to-top
- **Right-click menu** — shortcuts to pages, Quick Mode, undo/redo, preferences and print
- **Swipe** left or right on touch screens to move between pages
- **Voice commands** — say "mark present", "go to reports", "safe bunks" or "undo" (browser support varies)
- **Read aloud** — hear your overall attendance and which subjects are below target
- **Share** — send or copy a summary of your attendance
- **Guided tour** — a short walkthrough on first use; replay it from the command palette
 
### Keyboard shortcuts
 
| Key | Action |
| --- | --- |
| `1` – `6` | Dashboard, Hub, Simulator, Reports, Holidays & Cancelled, Settings |
| `P` / `A` / `C` | Mark Present / Absent / Cancelled (on the Hub) |
| `B` / `R` | Calculate safe bunks / recovery (on the Hub) |
| `Ctrl+K` | Command palette |
| `Ctrl+Z` / `Ctrl+Y` | Undo / redo |
| `Ctrl+S` | Save |
| `F` | Focus mode (hides navigation) |
| `?` | Show all shortcuts |
| `Esc` | Close or dismiss |
 
---
 
## Make It Yours
 
Open **Preferences** from the command palette or the right-click menu:
- **Themes** — Royal Purple, Midnight and Light (in Settings)
- **Text size** and **compact density**
- **Accent colour** picker
- **Focus mode** to hide the sidebar and top bar
- **Reduce motion** for fewer animations
- **Navigation language** — English, Hindi, Telugu or Urdu (right-to-left). Only the navigation labels are translated.
 
---
 
## Core Rules BunkMate Follows
 
1. **Attendance %** = (Attended ÷ Conducted) × 100
2. **Overall %** = total attended ÷ total conducted — never an average of subject percentages
3. **Cancelled classes never count** — they never increase attended or conducted
4. **Safe bunks round down** — you can't bunk a fraction of a class
5. **Recovery rounds up** — you need the full number of classes to recover
6. **No divide-by-zero** — subjects with zero conducted classes show "No classes recorded yet"
 
---
 
## Why Use BunkMate?
 
- **Stop guessing** — know exactly how many classes you can skip
- **Plan ahead** — simulate outcomes before making decisions
- **Stay safe** — get clear warnings when you're below target
- **Private by design** — all data stays on your device; nothing is sent anywhere
- **Installable and works offline** — install it from your browser like an app. After the first online visit, it keeps working without internet, and an offline banner tells you when you're disconnected
 
---
 
## Project Files
 
| File | Purpose |
| --- | --- |
| `index.html` | Page structure, styles and SEO tags |
| `app.js` | All app logic, calculators and features |
| `manifest.json` | Lets the app be installed (PWA) |
| `sw.js` | Service worker that enables offline use |
| `icon.svg` | App icon |
 
Keep all five files in the same folder.
 
## Run or Deploy
 
- **Locally:** serve the folder (for example `python -m http.server`) and open `http://localhost:8000`. Opening `index.html` directly works too, but install and offline mode need `http://localhost` or `https`.
- **GitHub Pages:** push all five files to your repository and enable Pages. It serves over HTTPS, so install and offline mode work.
 
---
 
## Good to Know
 
- Data is stored in your browser's local storage. Clearing browser data, or using a private window, erases your records. Use **Backup (JSON)** to keep a copy.
- Accounts are a simple on-device login for separating students on one device. Passwords are stored as plain text in local storage, so don't reuse a real password.
- Icons and fonts load from the internet on the first visit. They are cached for offline use after that.
- Voice commands, read aloud and share depend on what your browser supports.
 
---
 
## Tagline
 
> **Attend Smart. Bunk Safe.**
 
