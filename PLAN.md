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
- [ ] Setup, theme, bundled fonts and routing
- [ ] Dashboard, navigation and boot
- [ ] JSON encyclopedia and dossiers
- [ ] Search, filters, spoiler controls and bookmarks
- [ ] Planet map, chronology and family trees
- [ ] Commands, random lore and synthesized sound
- [ ] Mobile and keyboard checks, documentation and Vercel
- [ ] Open dev to main pull request
