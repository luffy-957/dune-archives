# Dune Archives: An Interactive Encyclopedia of the Known Universe

An unofficial fan encyclopedia presented as an Imperial archive terminal.

[Open Dune Archives](https://luffy-957.github.io/dune-archives/)

GitHub Actions publishes successful builds from dev to GitHub Pages.
Pages uses hash routes so shared dossier links work after a refresh.

## Local development

Use Node 22.14 or compatible and npm. From the repository root run

```sh
npm ci
npm run dev
```

Run `npm run build` to compile into dist and `npm run preview` to inspect it.
Vercel can import the repository using the Vite preset. Set main as the
production branch if desired. The rewrite in vercel.json serves deep links.
There is no API, account, external font request or required environment variable.

## Using the archive

- Skip the opening sequence with the button or enable reduced motion.
- Search by name, tag or content. Use arrows and Enter to open a match,
  or Escape to dismiss. Saved records and preferences persist in local storage.
- Select a planet on the schematic or follow a link in Family Trees.
  Map positions are illustrative. Timeline numbers indicate story order.
- Enter help in the terminal. Try random, saved, open Caladan or clear.
  A thumper might draw attention.
- Sound starts disabled. Web Audio generates wind and switch noise.
  Browsers may require a click to resume audio after a reload.

## Editing the archive

React Router serves /section/1 through /section/10, /section/saved and
/file/:id. React and Zustand read src/data directly. See PLAN.md for the schema.
Keep ids stable for bookmarks and use inverse for the reverse relationship label.
Keep plot reveals out of names, search tags, links and public descriptions.
The spoiler switch hides marked content in the interface. Bundled JSON remains
readable in the browser.

The scope is Frank Herbert’s first Dune novel, with selected differences from
Denis Villeneuve’s Dune: Part Two marked inside spoiler panels.
For context see [TIME on the film ending](https://time.com/6836017/what-comes-after-dune-part-two/).
Text and vector artwork were created for this project. Dune and its characters
belong to their respective rights holders. This project has no official affiliation.

## Release checks

Check the ten sections at narrow and wide widths, refresh a dossier URL,
verify spoiler exclusion in search, save and remove a bookmark, follow map
and relationship links, and test keyboard navigation and both themes.
