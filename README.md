<!DOCTYPE html>
<h1 align="center">📰 The Day in One Page — 27 November 2026</h1>
<p align="center"><b>Sum up 27 November's world news in one image · make.fun bounty</b></p>

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Euphoria61/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Euphoria61/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A front-page, 1024×1024 news image summing up **Friday, 27 November 2026** in one page: 35 stories from the day's wire (AP, Reuters, AFP, NYT, FT, CNBC, Al Jazeera, Khaleej Times), three dark vector hero illustrations, a UTC timeline, a numbers strip, and a DATE CHECK banner.

## Entry

- `entry.html` — the hand-built newspaper front page (pure HTML/CSS/SVG)
- `main.ts` — hardened entrypoint: date guard (FRIDAY · NOVEMBER 27, 2026 only; stale dates fail the build), DATE CHECK strip check, 1 MiB gate cap, copies the exact judged bytes to `/output`
- `entry.png` — the rendered 1024×1024 entry image

## Build

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Competition: https://make.fun/bounty/news-image-20261127
