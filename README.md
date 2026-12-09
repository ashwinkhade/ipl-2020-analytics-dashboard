# IPL 2020 Season Analytics

**Live dashboard:** [ipl-2020-analytics-dashboard.vercel.app](https://ipl-2020-analytics-dashboard.vercel.app/)

A responsive Next.js dashboard built from the full IPL 2020 match scorecard and ball-by-ball records. It includes season KPIs, league standings, eight team profiles, match explorer, player and innings rankings, venue and toss analysis, phase scoring, season trends, and the playoff bracket.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The production build is `npm run build`; serve it with `npm start` after building. Use `npm run typecheck` to run the TypeScript check. Next.js 16 requires Node.js 20.9 or newer.

## Dataset and attribution

`public/data/matches.csv` and `public/data/deliveries.csv` contain the 60 IPL 2020 matches and their 14,559 ball-by-ball records. They were filtered by match date (2020-09-19 through 2020-11-10) from the public IPL Complete Dataset distributed by [waquararshadkhan/ipl-analytics](https://github.com/waquararshadkhan/ipl-analytics), whose README attributes the underlying collection to Kaggle's IPL Complete Dataset. The source repository provides cleaned and original CSV files; this project uses the original `matches.csv` and `deliveries.csv` fields and retains the two IPL 2020 season CSVs for transparent calculations.

Source fields use the historical name **Kings XI Punjab** for the franchise now called Punjab Kings. The dashboard keeps the season's historical name. Season labels can appear as `2020/21` in historical data because the tournament crossed calendar years; this extract is selected by the actual 2020 match dates.

## Calculation notes

- Team league records and points include the 56 league games only; the four playoff results do not affect standings. Win = 2 points, no result = 1.
- Runs, boundaries, player scores, wickets, innings totals, phase totals, and venue averages are aggregated from delivery rows. Super Over innings (innings 3 onward) are excluded from season and player statistics; match outcomes retain the final match winner. Batter runs exclude extras; team totals include extras.
- Legal balls exclude wides and no-balls. Bowlers are charged wides and no-ball runs for economy; byes and leg-byes are excluded from bowler runs conceded.
- NRR is computed from runs scored and conceded per legal ball. A side all out is charged its full 20-over allocation. The league table sorts by points and computed NRR.
- Team wickets lost count dismissals in the delivery data, including run outs. Bowler wickets exclude run outs and other non-bowler dismissals.
- Rate rankings use a visible minimum of 30 balls for top strike rate and 10 overs for best economy.
- Source-level scorecards do not always include a ready-made innings score, so innings scores in the dashboard are reconstructed from all delivery totals and dismissal rows.

## Deployment

Import the repository into Vercel and use the detected Next.js defaults. No environment variables or secrets are required. The dataset is bundled as static CSV files and loaded by the browser.

## Data files

- `public/data/matches.csv` — match dates, teams, toss, venue, result and player of the match.
- `public/data/deliveries.csv` — one row for each delivery event, including extras and dismissal fields.
