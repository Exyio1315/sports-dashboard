# Live sports dashboard

Live scores, schedules, predictions and game graphics for the NFL, college football, NBA, college basketball, NHL, MLB, soccer (Premier League, Champions League, La Liga, MLS), Formula 1, tennis (ATP and WTA), golf (PGA Tour), UFC, NASCAR, and CS2 and Rainbow Six Siege esports.

**Open it:** https://exyio1315.github.io/sports-dashboard/

- Data comes from ESPN's public feeds, plus OpenF1 for F1 timing. Visitors need no accounts or keys. CS2 and Siege matches come from PandaScore (see [Esports data](#esports-data)).
- Your followed teams, players and alerts are saved in your own browser.
- See [CHANGELOG.md](CHANGELOG.md) for what changed in each update.

## Features

This list is kept up to date with every change.

### Scores and schedules
- **Navigation** has six main sections: **Scores**, **★ Favorites**, **▶ Watch** (the watch guide), **⊞ Multi-view**, **Picks** and **Fantasy**. Under Scores, a row of sport chips picks All, NFL, College Football, NBA, College Basketball, NHL, MLB, Soccer, CS2, Siege, Formula 1 or More sports, and each chip shows how many games are live. Scores remembers the last sport you opened.
- On phones the six sections sit in a bar along the bottom of the screen, like an app, and the sport chips scroll sideways at the top. The browser Back button steps back through sections, sports and game pages.
- Scores update on their own: every 15 seconds while a game is live, every minute otherwise.
- Game cards show the score, clock, TV channels, records and a win-probability bar. Upcoming games also show the **betting line**: spread, over/under and moneyline, with ▲▼ when the line has moved since it opened.
- **"Night Stadium" design**: dark scoreboard look with a lime accent, team-color strips on every game card and a red glow on live games.
- **Light and dark mode** (☀/☾ button) and a **compact view** (▤ button) that fits more games on screen. Both are remembered.
- Date picker with Prev, Today and Next, plus **Next games »**, which jumps to the next day (or football week, or soccer match week) with games, even across an offseason.
- Soccer league chips for the Premier League, Champions League, La Liga and MLS.

### Watch guide
- **📺 Watch guide tab**: every game today across all leagues, ranked best first by a **watch score**. The score goes up for close games, close-and-late finishes, overtime, ranked or playoff matchups, two winning teams and your own teams, and each game shows why (for example "Close and late" or "Your team").
- Each game lists where to watch (TV channel first, then streams). Filter by All, Live now or Later today.
- The All sports tab starts with the top 3 games to watch right now.

### Multi-view
- **⊞ Multi-view tab**: pin 2 to 4 games and follow them side by side (stacked on phones). Each panel shows the live score, clock, TV channel, down and distance or base runners, a small win-probability line and the last three plays. Panels update every 15 seconds while games are live.
- Add games with **+ Add games** on the tab, ⊞ on any game page, or ⊞ in the Watch guide. × removes a game, ↗ opens its full game page. Your picks are remembered.

### Game pages
Tap any game for its own page:
- **Football**: field graphic with ball position, current drive and last play.
- **Baseball**: diamond with runners on base, count, outs and the last play.
- **Hockey**: rink shot map.
- **Basketball**: half-court shot chart.
- **Soccer**: pitch graphic with goals, cards and lineups.
- Line score by period, team stats side by side, game leaders and full box scores.
- **Win-probability chart** near the top of every live or finished game, in both teams' colors with quarter (or period or inning) markers. Drag or tap anywhere on it to see the score, clock, play and odds at that moment. A **Biggest swings** list shows the three plays that moved the odds most; tap one to jump to it.
- ESPN predictions and odds-implied percentages.
- **Where to watch**: TV channels and streaming services, including which are local to one team's market.
- **Highlights**: ESPN video clips that play right on the game page.
- **Play-by-play** with three filters: **Key plays** (scores, turnovers and any play that swung the win probability by 8% or more; in basketball, lead changes, ties and clutch baskets), **Scoring** and **All plays**. Each play shows the clock, score and how much it moved the odds. In football, tap any drive in **All drives** to see its plays; scoring drives are marked.
- **Add to calendar** on upcoming games: **+ Google Calendar** opens Google Calendar with the game filled in, and **+ Apple / Outlook** downloads it as a calendar file.
- **⊞ Add to Multi-view** on every game.
- **Form and head-to-head**: each team's last five results (W/L) and the season series between the two teams.

### Betting lines
- **Lines** button on every league: each game's spread and total, open → now, with up/down movement and a mini chart.
- Game pages have a **Line movement** box with the same data and a bigger chart. Changes between open and now are recorded while the page is open.

### Picks with friends
- **Picks tab**: pick winners for any league, then tap **Share my picks** and send the link. When friends open it, their picks join your leaderboard, and yours join theirs when they send theirs back.
- The leaderboard tracks right, wrong, pending and win % for everyone as games finish. You can also pick from any game page.
- No accounts: picks live in each person's browser and travel by link. Re-share after new picks.

### Fantasy football
- **Fantasy tab**: enter your Sleeper username (or a public ESPN league ID) to see your matchup with live points, starters and bench, plus every other matchup in your league.

### More sports
- **Tennis**: ATP and WTA tournaments with every match, set scores, rankings and live status.
- **Golf**: PGA Tour leaderboard with position, score to par and each round, plus upcoming tournaments.
- **UFC**: the full fight card with weight classes, records and results, main event first, plus upcoming events.
- **NASCAR**: Cup Series race results or running order, plus the upcoming schedule.

### CS2 and Rainbow Six Siege
- Schedules, live map scores and results from the last week to two weeks ahead, with event, stage, best-of format and stream links.
- CS2 shows top events first; **All matches** adds smaller tournaments. On days with only smaller tournaments, those show right away.
- Match pages show who won each map and each team's recent form. Follow teams for alerts, add matches to your calendar, Multi-view or Picks, and find them in search and the Watch guide.
- Scores run several minutes behind the live match, and a match appears once both teams are known.

### Standings and playoff brackets
- Standings for every league, grouped by conference and division, with playoff seeds marked.
- **Playoff brackets** (Bracket button) for the NFL, NBA, NHL and college football. College football shows the real College Football Playoff bracket. The NFL, NBA and NHL show a bracket projected from today's standings until the playoffs start, then the real matchups and series scores.
- F1 driver and constructor championships.

### Formula 1
- Season calendar, and results for every session (practice, qualifying, sprint, race) with a podium.
- **Live timing** from OpenF1: track map with every car, gaps, intervals, laps and tyres. Finished sessions can be replayed with a slider.

### Search, team pages and player profiles
- One search box for teams, players, F1 drivers and games on the board.
- **Team pages**: record, standing, upcoming games, results and the latest news (stories about that team listed first).
- **Player and driver profiles**: tap a name in search, box scores, game leaders, lineups, F1 results, driver standings or your Favorites. Each profile shows photo, team, position and bio, season stat highlights with league rank, the current game, the latest injury and performance update, season and career stats, recent game log, and the latest news and videos.
- **Player trends**: average over the last five games next to the season average for each stat, a 🔥 Hot / ❄ Cold / Steady tag, and a mini chart of their main stat game by game. Driver profiles show championship position and points.

### Favorites and alerts
- Follow teams (★ on a game page or team page) and players or drivers (☆ in box scores, leaders, lineups, F1 results, standings, search or their profile).
- **★ Favorites tab**: your teams' current games, next and last results, and live stat lines for your players and drivers.
- **📅 Your schedule** on the Favorites tab: your teams' games for the next 3 weeks, grouped by day with time, league and TV. Each game has **+ Google** (opens Google Calendar with it filled in) and **+ Apple** (downloads it for Apple Calendar or Outlook).
- **Add all to calendar** on the Favorites tab, or "📅 Add games to calendar" on any team page, downloads every upcoming game as one .ics file (time, venue and TV). A short how-to explains adding it to Apple Calendar, Outlook or Google Calendar.
- **Sync between devices**: "Sync to another device" on the Favorites tab makes a link. Open it on your phone or PC and choose Add to mine or Replace mine. Nothing is stored on a server; your favorites travel inside the link.
- **Alerts** (turn on with the Alerts button): pop-up, sound and browser notification when a followed team's game starts, scores or ends, and when a followed player scores (points, goals, touchdowns, runs, home runs or RBIs). Alerts work while the page is open (including the installed app while it's open).

### Install as an app
- On Android or desktop Chrome/Edge, tap **⤓ Install** in the header. On iPhone, open the site in Safari, tap Share, then **Add to Home Screen**.
- It opens full screen with its own icon. It also works offline, showing the last scores it loaded.

### Works on phones
- Layout adjusts to phone screens: full-screen game pages, swipeable tabs, a stacked header and full-width controls.
- Add it to your home screen from your phone's browser to open it like an app.

## Esports data

The PandaScore API needs a private token, so the page never calls it directly. A scheduled GitHub Action (`.github/workflows/esports.yml`) starts every 15 minutes (GitHub can run it late), keeps refreshing every 4 minutes while a match is live or about to start, and publishes `esports.json` to the `data` branch, which the page reads.

- **Setup:** create a free [PandaScore](https://pandascore.co/pricing) account, then add its token as a repository secret named `PANDASCORE_TOKEN` (Settings > Secrets and variables > Actions). To load matches right away, run **Esports matches** from the Actions tab.
- Without the secret, the runs do nothing and the CS2 and Siege tabs say matches aren't available.
- GitHub pauses scheduled actions after 60 days without repository activity. If the tab says the feed looks stuck, re-enable the workflow in the Actions tab.
