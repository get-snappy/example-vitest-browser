# Vitest Browser Mode + React + Get Snappy Example

Demonstrates full-document visual regression testing in **Vitest Browser Mode** (Playwright provider) using `@get-snappy/vitest` (`snap` and `createVitestSnap`).

## Highlights

- Real Chromium rendering via `@vitest/browser` — no `layout_wrapper` or `inject_stylesheets` needed
- Full `document` serialization including `<canvas>` charts, live `<select>` values, and Tailwind CSS v4 styles
- Responsive viewports (`800x420`, `375x500`) and dark mode (`dark_mode: true`)

## Run Locally (No API Key Required)

```bash
npm install
npx get-snappy install-browsers
npm run snappy:dry-run
```
