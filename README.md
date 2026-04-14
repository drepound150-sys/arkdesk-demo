# ArkDesk Ops Demo App

A standalone Next.js 13 App Router demo application showcasing field service operations for energy infrastructure. All data is static and sourced from `@/lib/demo-data`.

## Features

### Dashboard (/)
- **KPI Bar**: 6 metrics cards showing:
  - Open Tickets count
  - P0/P1 Critical count (red when active)
  - SLA Compliance percentage (green/amber/red based on threshold)
  - Average Triage Time
  - AI Accuracy with trend
  - Available Technicians
- **AI Learning Sparkline**: SVG chart showing accuracy trend over 8 weeks (82% → 93%)
- **Tickets by Severity**: Horizontal bar chart
- **At-Risk SLA**: Live countdown timers updating every second
- **Recent Activity**: Event feed with relative timestamps

### Queue (/queue)
- **Table View** (default):
  - Full data table with sortable columns
  - Multi-select with tri-state checkbox
  - Live SLA countdown timers
  - Search and filter
  - Floating bulk action bar when items selected
  
- **Kanban View**:
  - 4 columns: New, Triaged, In Progress, Resolved
  - Drag-and-drop card movement
  - Color-coded severity badges
  - Toast notifications on actions

## Design System

### Colors
- **Background**: `bg-surface` (hsl 225 30% 6%)
- **Cards**: `bg-surface-2`, `bg-surface-3`
- **Accent**: `text-accent-cyan` (cyan)
- **Severity**: 
  - P0: `text-sev-p0` (red)
  - P1: `text-sev-p1` (orange)
  - P2: `text-sev-p2` (yellow)
  - P3: `text-sev-p3` (blue)
  - P4: `text-sev-p4` (slate)

### Font
- **Mono**: Use `font-mono` for ticket IDs and numbers
- **Size**: Use `text-xxs` for small badges

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start
```

Visit `http://localhost:3000` for the dashboard and `http://localhost:3000/queue` for the queue view.

## File Structure

```
demo-app/
├── app/
│   ├── page.tsx           # Dashboard page
│   ├── queue/
│   │   └── page.tsx       # Queue view (table + kanban)
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── lib/
│   └── demo-data.ts       # Static demo data and helpers
├── components/
│   └── Toast.tsx          # Toast notification component
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## Data Source

All data comes from `/lib/demo-data.ts`:
- `DEMO_TICKETS`: 15 sample tickets with different severities and statuses
- `DEMO_EVENTS`: 8 sample operational events
- `DEMO_TECHNICIANS`: 5 field technicians
- Helper functions: `getSLAMetrics()`, `getOpenTickets()`, `getCriticalTickets()`, `getAtRiskSLATickets()`, etc.

## Key Features

### Live Timers
SLA countdown timers update every second:
- Green: >2 hours
- Amber: 30m-2h
- Red: <30m
- "BREACHED" in red: Past SLA

### Toast Notifications
Simple toast notifications appear for:
- Bulk ticket actions
- Kanban card movements
- Route/dispatch operations

### Responsive Design
Built with Tailwind CSS for dark theme with full mobile responsiveness.

## Notes

- No database—all data is static in memory
- All components are `'use client'` for interactivity
- Uses lucide-react for icons
- SVG sparkline for AI accuracy trend
- HTML5 drag-and-drop for Kanban
