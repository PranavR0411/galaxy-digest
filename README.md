# Galaxy Digest

A daily, swipeable digest of new galaxy papers on arXiv.

- `index.html` is the app. `data/<date>.json` holds one day each and `data/index.json` lists the days.
- `deep/player.js` draws deep dives. In the Claude version of the app, Claude writes them when you tap.
- `tools/build.py` packs the app and its data for the Claude version.
- `DAILY.md` describes how each day is written.
- `python3 tools/check.py` checks the data and rebuilds the list of days.

Summaries are paraphrased from the papers by Claude and can contain mistakes. Check the linked paper before citing anything. Fonts: Sofia Sans, SIL Open Font License.
