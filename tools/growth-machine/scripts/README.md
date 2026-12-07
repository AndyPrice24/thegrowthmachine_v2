# Checking scripts (no client data)

Run with Node and Playwright. Paths are passed in; nothing here reads a fixed client file.

- `merge.cjs <studio.html> <backup.tgm.json> <out.json> [updates…]`: imports a Studio backup, merges update files in order, writes the merged client and reports page errors. Use it to check every update file before it goes to the updates folder.
- `gantt.cjs <studio.html> <backup.tgm.json> <out.png> [updates…]`: draws the plan chart (with the work under way) from real data and screenshots it.
