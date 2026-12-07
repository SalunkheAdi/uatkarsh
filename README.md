# Smart Campus Cleanliness – LPU Drainage Management

Web portal for **PID803 – Product Design Studio-II (CA-3)** by **Utkarsh Ramesh Shingade** (Reg No: `12304326`, Roll No: `7`, Lovely Professional University).

## Features
- **Login & Account Registration Page**: Role-based authentication for **Students** and **Maintenance Staff**, persistent sessions (`localStorage` / `sessionStorage`), and one-click demo access.
- **Real-Time Notification System**:
  - Live unread counter badge, bell ring animation, and toast alerts.
  - Notification Center drawer with category filters (`All`, `Unread`, `Complaints`, `Schedule`, `Alerts`), click-to-navigate, and `Mark all read` / `Clear`.
  - Optional Browser Desktop Push Notifications (`Enable Alerts`).
  - Automatic notifications on new complaints, staff status updates, new cleaning schedules, feedback, and staff campus alert broadcasts.
- **Complaint Reporting & 4-Step Tracking**: Photo upload with preview & lightbox, urgency levels, search, and status filtering.
- **Interactive Cleaning Schedule & Staff Portal**: Monthly calendar, staff complaint queue with custom update notes, and campus-wide alert broadcaster.

## Demo Credentials
| Role | ID / Email | Password |
| :--- | :--- | :--- |
| Student | `12304326` or `student@lpu.in` | `lpu123` |
| Maintenance Staff | `MAINT-001` or `staff@lpu.in` | `staff123` |

## Run Locally
```bash
npm run dev
```
Or serve the folder with Python:
```bash
python -m http.server 3000
```

## Deploy to Vercel
### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
Accept the default project settings (Framework Preset: `Other`, Output Directory: `.`).

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep Framework Preset as **Other** and click **Deploy**. `vercel.json` handles clean URLs, rewrites, and security headers automatically.
