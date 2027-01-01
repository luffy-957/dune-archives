# Dune Archives
Work on dev. Build and push each milestone. The first unchecked task is the next step.

## Structure
- index.html, vite.config.js, package.json and vercel.json at root
- src/main.jsx mounts the router and theme
- src/components contains dashboard, record and interactive views
- src/data holds JSON, src/store.js holds Zustand preferences
- src/style.css contains Tailwind and terminal styling

## Schema
sections.json lists ordered section names. records.json is an array of
{id, section (1-based), name, tag, text, spoiler?, film?, links?: id[]}.
Timeline order follows the JSON. Planet positions use optional x and y.
Relationships use {from, to, label, spoiler?} with character ids.
Only explicitly revealed spoiler fields and edges may render.
Local storage holds theme, sound, bookmark ids and spoiler preference.

## Checklist
- [x] Setup, theme, bundled fonts and routing
- [x] Dashboard, navigation and boot
- [x] JSON encyclopedia and dossiers
- [x] Search, filters, spoiler controls and bookmarks
- [x] Planet map, chronology and family trees
- [x] Commands, random lore and synthesized sound
- [x] Mobile and keyboard checks, documentation and Vercel
- [x] Open dev to main pull request #1
