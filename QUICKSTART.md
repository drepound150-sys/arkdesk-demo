# Quick Start Guide

## Setup
```bash
cd /mnt/arkdesk-ops/demo-app

# Install dependencies
npm install
# or
yarn install
```

## Run the Demo
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

### 1. Live AI Triage: `/triage`
**URL**: `http://localhost:3000/triage`

The "wow moment" screen showing AI classification in real-time:
- Click any of the 3 preset scenarios to see instant triage output
- Or paste custom ticket text and hit "Analyze Ticket"
- Watch the results reveal sequentially with smooth animations
- Provide feedback with thumbs up/down
- See how the AI confidence levels change

Key interactions:
- Preset cards auto-fill the custom input field
- "Clear & Use Custom" button resets to start over
- Analyze button triggers 1.5s animation with staggered reveals
- Feedback buttons show a brief toast notification

### 2. Ticket Detail: `/ticket`
**URL**: `http://localhost:3000/ticket`

In-progress ticket view with all features:
- **SLA Countdown**: Live timer ticking every 500ms
  - Pause/resume with accumulated pause time tracking
  - Color changes: green → amber → red as deadline approaches
- **Escalation Chain**: Visual timeline showing 3 escalation levels
  - Click "Simulate Timeout" to advance to next level
- **Parts & Inventory**: Manage 2 parts with status cycling
  - Click "Advance Status" to cycle: needed → ordered → available → installed
  - Click "I need a part" to open inline form
- **Activity Timeline**: 8 events showing ticket history
  - Color-coded by event type
  - Relative timestamps ("5m ago", "Just now", etc.)
- **AI Triage Analysis**: Collapsible card with full classification details
- **Repeat Issue Callout**: Shows similar resolved ticket (ARK-2341) with match percentage

Key interactions:
- All section headers are clickable to collapse/expand
- SLA pause/resume buttons swap based on state
- All state updates are tracked in React (no persistence)
- Escalation and parts update via updateTicket function

## Technical Stack

- **Framework**: Next.js 13 (App Router)
- **UI**: React 18 with Hooks (useState, useEffect)
- **Styling**: Tailwind CSS with custom dark theme
- **Icons**: lucide-react
- **Data**: Client-side in-memory store (no database)

## File Structure

```
demo-app/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Tailwind + color variables
│   ├── triage/
│   │   └── page.tsx        # Live AI Triage page
│   └── ticket/
│       └── page.tsx        # Ticket Detail page
├── lib/
│   └── demo-data.ts        # Data types + sample ticket
├── QUICKSTART.md           # This file
└── IMPLEMENTATION_SUMMARY.md # Detailed feature list
```

## Design Tokens

**Colors**:
- `bg-surface` (rgb(17 24 39)) — Main background
- `bg-surface-2` (rgb(31 41 55)) — Card backgrounds
- `bg-surface-3` (rgb(55 65 81)) — Input backgrounds
- `bg-accent-cyan` (rgb(34 211 238)) — Primary accent
- `text-sev-p0` through `text-sev-p4` — Severity colors (red → orange → yellow → blue → gray)

**Typography**:
- `font-mono` — For IDs, part numbers, percentages
- `font-bold` — Headers and emphasis
- `text-xs uppercase` — Section labels

## Development Notes

All state is managed with `useState`:
- Changes don't persist between page refreshes
- SLA countdown uses `useEffect` with `setInterval`
- Part status cycles through local array state
- Escalation level increments on demand

No external APIs are called. All data is pre-computed in `/lib/demo-data.ts`:
- TRIAGE_SCENARIOS array with 3 demo scenarios
- Sample ticket (ARK-2847) with 8 activity events
- Similar resolved ticket reference (ARK-2341)

## Customization

To add more preset scenarios, edit `TRIAGE_SCENARIOS` in `/lib/demo-data.ts`:
```typescript
export const TRIAGE_SCENARIOS = [
  {
    id: 'unique-id',
    title: 'Scenario Title',
    description: 'Ticket text...',
    triage: {
      category: 'Category Name',
      confidence: 95,
      severity: 'P1',
      severityReasoning: '...',
      queue: 'field_dispatch',
      summary: '...',
      nextActions: [...],
      riskFlags: [...],
    },
  },
];
```

To modify the sample ticket, edit the `sampleTicketWithParts` object in the same file.
