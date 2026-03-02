# Nightly Build — March 3, 2026

## Smart Task Prioritizer v1.0

### What I Built
An intelligent task prioritization dashboard that automatically scores and ranks tasks using a multi-factor algorithm. Features two views:

1. **Top 3 Focus View**: Shows the 3 highest-priority tasks based on auto-calculated scores
2. **Eisenhower Matrix View**: Visual 2×2 grid for Do First / Schedule / Delegate / Eliminate decisions

### Auto-Scoring Algorithm
Tasks are automatically scored (0-100) using:
- **Priority weight**: P0=40pts, P1=30pts, P2=20pts, P3=10pts
- **Overdue penalty**: +3pts per day overdue (max 30)
- **Stagnation penalty**: +1.5pts per day untouched (max 15)
- **Urgency bonus**: +10pts for urgent tasks
- **Importance bonus**: +5pts for important tasks

This addresses the pain point from outcomes.jsonl: *"Need to surface overdue tasks more aggressively; consider auto-prioritization"*

### Why It Helps
- Eliminates decision fatigue: algorithm tells you what to do first
- Surfaces the 6 overdue tasks (including 18-day overdue P1s) that need immediate attention
- Eisenhower Matrix helps batch decisions on what to delegate vs eliminate
- One-click task completion tracking

### Live URL
**https://b8749212.task-prioritizer-david.pages.dev**

### GitHub Repo
https://github.com/MYO-HAE/task-prioritizer-david

### How to Test
1. Visit the live URL
2. Check the "Top 3 Focus" view — verify tasks are ranked by score
3. Switch to "Eisenhower Matrix" view — verify 2×2 grid layout
4. Click the circle button next to any task to mark complete
5. Check that the stats bar updates (Overdue / P0-P1 / Completed / Total)

### Sample Data
Includes 8 representative tasks from David's actual projects:
- 2 P1 tasks overdue 16-18 days (Ark Academy pilot, Oilyburger grant)
- 1 P0 critical fix (Notion endpoint)
- Cross-project representation (Ark Academy, Woojoosnt, Oilyburger, Personal, Learning, Ops)

### Tech Stack
- React + TypeScript + Vite
- Tailwind CSS v4 (with @tailwindcss/postcss)
- Cloudflare Pages

### Next Optimization
1. **Notion API Integration**: Pull live tasks instead of static sample data
2. **Real-time scoring**: Recalculate scores as due dates approach
3. **Task creation**: Add inline task creation with auto-categorization
4. **Drag-and-drop**: Manually reorder within Eisenhower quadrants
5. **Daily email**: Send Top 3 to Slack each morning

### Deployment Notes
- Project: task-prioritizer-david
- Branch: main
- Built with: `npm run build` → `dist/` folder
- Deployed via: wrangler pages deploy
- Account ID: c2bc22672e86741139fa54b620a98f35

---
Built by Alice | Nightly Build Cron
