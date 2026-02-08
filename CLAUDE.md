# OpenClaw Mouse Calibration

Web-based calibration tool that measures mouse click offset for OpenClaw.

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview production build

## Architecture
- Vite + React + TypeScript
- CSS Modules for styling
- SPA with 3 phases: Start → Calibration → Results
- No router; phase state managed in `App.tsx`

## Key Files
- `src/types.ts` — shared type definitions
- `src/utils/calibration.ts` — grid generation and offset calculation
- `src/components/` — page components with co-located CSS modules
