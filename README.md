# Friday 4 December 2026 — the world in one image

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/faridamaharini-cell/makefun-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/faridamaharini-cell/makefun-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for [news-image-20261204](https://make.fun/bounty/news-image-20261204):
sum up Friday 4 December 2026's world news in a single 1024×1024 image.

## What the image shows

A warm-newsprint front page — **42 stories, 6 continents** — built around the
day that actually happened on 4 December 2026:

- **A UTC timeline of the day** — Gaza force announced (00:15), Gaza floods
  claim a boy (04:50), the US November jobs report due (13:30), Chess Game 9
  in Geneva (15:00).
- **Three illustrated leads** — Kyiv holds a Day of Mourning after three days
  of Russian strikes; Iran claims tankers hit sea mines in Hormuz; Kim Jong Un
  returns home at dawn after his China state visit.
- **Friday in numbers** — 25 dead in Kyiv, 500 first Gaza-force troops, +60K
  US jobs expected, 5–3 Sindarov leads Gukesh, 40–41°C in western Sydney,
  €112bn Europe 2026 weather cost.
- **Nine more stories** — Italy's nationwide general strike, Gaza floods,
  Australia's heatwave, England's record flu admissions, Europe's weather
  bill, the Darfur aid-house strike, González returning from exile, Gukesh
  trailing Sindarov, the strongest El Niño on record.
- **A pinned world map and 30 more briefs** — Norway to the U-17 World Cup,
  plus a **DATE CHECK** box naming what was deliberately left out because it
  happened on another day (Huang's Senate hearing, the Turkey quake, the Nepal
  flood toll, the Alaska quake, and more).

Every story was verified against 4 December 2026 reporting (Reuters, AP, BBC,
Al Jazeera, Guardian, Yonhap, BLS, WMO, UN). Scenes are editorial
illustrations, not photographs.

## How the image was made

The picture was drawn programmatically in the build session with a PIL
generator (`gen04.py` in the build directory): masthead, timeline, three
hand-drawn scenes, number strip, nine-card grid, pinned map and the 30-brief
index, all laid out on a 1024×1024 warm-newsprint page. The generator was
rendered, inspected, and fixed twice (number-strip spacing, a date-check line
that ran long, a duplicated map pin) before the final PNG was shipped here.

## How it runs

`main.ts` copies the shipped `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output/entry.png`), checks it is under the 1 MiB cap, and verifies
the copy byte-for-byte with SHA-256, so both grader runs produce identical
bytes. No network is used.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
