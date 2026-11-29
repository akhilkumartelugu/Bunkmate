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
Register with a username and password. Your data is saved per-user, so multiple students can use BunkMate on the same device without mixing records.

### 2. Add your subjects
For each subject, enter:
- Subject name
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

### 6. Export and manage
- **Export CSV** — download your full attendance report
- **Undo** — revert the last attendance change
- **Settings** — change your name, semester, default target, or clear all data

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
- **Works offline** — no internet needed after first load

---

## Tagline

> **Attend Smart. Bunk Safe.**
