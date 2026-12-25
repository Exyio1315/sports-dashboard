# Changelog

All updates to the live sports dashboard. Newest first.

## 2026-12-25

### Added
- **CS2 and Rainbow Six Siege matches**: new CS2 and Siege chips under Scores, plus sections on the All tab. Schedules, live map scores and results, with the event, stage, best-of format and stream links on each match page.
- CS2 opens on **Top events**; tap **All matches** to include smaller tournaments. Days with only smaller tournaments show them right away.
- Esports teams work with Favorites, alerts, team pages, search, the Watch guide, Multi-view, Picks and the calendar buttons.
- Match data comes from PandaScore through a GitHub Action (`.github/workflows/esports.yml`), which needs a `PANDASCORE_TOKEN` repository secret.

### Fixed
- CS2 and Siege refresh more reliably: each automatic run now keeps updating while a match is live or about to start.

## 2026-12-13

### Changed: navigation
- The single long row of 15 tabs is now **six main sections** (Scores, Favorites, Watch, Multi-view, Picks, Fantasy) with a **row of sport chips** under Scores. Live counts show on the Scores section and on each sport chip; Multi-view and Favorites show how many games or follows you have.
- **Phones get a bottom navigation bar** with icons for the six sections, so every section is one tap away without scrolling the tab row.
- Scores remembers the last sport you opened, and switching sections scrolls back to the top.

### Added
- **📺 Watch guide** tab: today's games in every league ranked by a watch score (close games, late drama, overtime, ranked and playoff matchups, your teams), with the reasons and where to watch. Filters for Live now and Later today. The All sports tab now opens with the top 3 games to watch.
- **⊞ Multi-view** tab: pin up to 4 games side by side with live scores, situation, a win-probability line and the latest plays. Add games from the tab, any game page or the Watch guide.
- **Play-by-play** on game pages: Key plays, Scoring and All plays filters, with how much each play moved the win probability. Football drives open to show their plays, and scoring drives are marked.
- **Calendar buttons**: + Google Calendar and + Apple / Outlook on upcoming game pages, and a **📅 Your schedule** list on the Favorites tab (next 3 weeks) with the same buttons on every game, plus Add all.
- **Betting lines on game cards**: upcoming games show spread, over/under and moneyline chips, with ▲▼ when the line has moved since it opened.

### Fixed
- **Smoother scrolling**, especially on game pages: removed the blur effects behind the header and game page and the fixed background repaint that made scrolling lag. The look stays the same.

### Changed
- The **win-probability chart** is bigger, sits near the top of the game page, uses team colors with period markers, and can be dragged or tapped to see the play, clock and score at any moment. A **Biggest swings** list shows the three plays that moved the odds most.
- Where-to-watch lists put the TV channel before streaming services.
- **New look ("Night Stadium")**: a full visual redesign. Deep navy-black background with a faint stadium grid, an electric lime accent, a stadium-scoreboard display font for scores and headings, and a broadcast-style mono font for clocks and stats.
- Game cards carry a **team-color strip** along the top (away color on the left, home on the right), lift on hover, and live games glow red.
- Pill-shaped sport tabs, a frosted-glass header, a search box with an icon, and redesigned game pages, tables, toasts and buttons. Light mode and compact view were restyled to match.
- The redesign itself kept every feature and data source the same.

## 2026-12-11

### Added
- **Install as an app**: own icon, full screen, and works offline with the last scores loaded. An ⤓ Install button appears where the browser supports it; on iPhone use Share → Add to Home Screen.
- **Playoff brackets** for the NFL, NBA, NHL (projected from standings until the playoffs) and the real College Football Playoff bracket.
- **Betting lines tracker**: a Lines view per league and a Line movement box on game pages, with spread and total open → now and a movement chart.
- **Picks with friends**: a Picks tab with share links and a leaderboard. You can also pick from game pages.
- **Fantasy tab**: your Sleeper league (by username) or a public ESPN league, with live matchup points.
- **More sports tab**: tennis (ATP and WTA matches with set scores), golf (PGA Tour leaderboard), UFC (full fight cards with records and results) and NASCAR (results and schedule).
- **Light and dark mode** toggle, and a **compact view** that fits more games on screen.
- **Where to watch** on game pages: every TV channel and stream, with local-market channels marked. Cards now list up to two channels.
- **Highlights** on game pages: ESPN video clips that play in the page.
- **Form and head-to-head** on game pages: each team's last five results and the season series.
- **Player trends** on profiles: last five games against the season average, a hot/cold tag and a mini chart.
- **Calendar export**: download your favorite teams' upcoming games (or one team's) as an .ics file for your calendar.
- **Sync favorites** between devices with a share link. No account or server needed.
- **Player and driver profiles**: tap any player or driver name (search, box scores, leaders, lineups, F1 results, driver standings, Favorites) to open their profile. It has their bio, season highlights, the current game, the latest update, season and career stats, recent games and recent news.
- **News on team pages**: each team page now ends with the latest ESPN stories and videos, with stories about that team first. News links open on ESPN in a new tab.
- **★ Favorites tab**: everything you follow in one place. It shows your teams' current games, players and drivers with live stats, and a card for each team with its record, next game and last result.
- **Player scoring alerts**: with Alerts on, you get a pop-up and a sound when a followed player scores:
  - NBA and college basketball: points
  - NHL and soccer: goals
  - Football: touchdowns
  - MLB: runs, home runs and RBIs
- **Follow players and F1 drivers**: tap ☆ in box scores, game leaders, soccer lineups, F1 results or driver standings, or follow them from search. A "Your players & drivers" section shows live stat lines, and followed players are highlighted in box scores and F1 timing.
- **Search**: one box for teams, players, F1 drivers and games on the board. Picking a team opens a team page with its record, standing, upcoming games and results.
- **Date picker and "Next games »"** for every league. The button jumps to the next day with games, the next week for football, or the next week of matches for soccer, and it works across offseasons.

### Changed
- The Refresh button is now ↻, to make room for the new buttons on phones.
- In search, tapping a player or driver now opens their profile. Use the ☆ Follow on the right to follow them without leaving search.
- Player cards on the Favorites tab open the player's profile, which links to their current game.
- Team colours that clash or are too dark now switch to the team's alternate colour.
- Cleaner hockey rink drawing. Better football drive start and last-play detection.

### Improved
- **Phone layout**: the tabs no longer squash together and the open tab scrolls into view. The header is shorter and no longer sticks to the top, so more scores fit on screen. Search, date controls and the Scores/Standings switch use the full width. Game pages open full screen, with team names, logos and scores stacked so they fit, and tighter spacing in every panel. Alert pop-ups span the bottom of the screen.
- **Feature list**: README.md now lists every feature, and it is updated with each change.

### Fixed
- First-time visitors saw "Couldn't reach the score feed (reading 'kind')". The default tab was missing on a fresh browser. It now loads straight to All sports.

### Added: big update
- More leagues: NBA, men's college basketball, Premier League, Champions League, La Liga and MLS.
- Basketball half-court shot charts. Soccer pitch showing where goals came from, a match timeline and lineups.
- Standings and playoff pictures for the NFL, NHL, MLB, NBA and soccer, with the playoff cutoff line, clinch badges and follow stars.
- Game leaders and full player box scores on every game page.
- F1 live timing from OpenF1: track map with car positions, gaps, intervals, lap times, tyres, and a replay slider for past sessions.
- Follow teams. They're pinned to the top, with pop-up and sound alerts for kick-off, scores and finals.

## Initial release
- Live scores, schedules and results for the NFL, college football, NHL, MLB and F1, refreshing every 15 seconds while games are live.
- Win probability and odds-based predictions.
- Game pages with graphics:
  - Football: field position, first-down line and drive
  - Baseball: diamond with base runners and the ball/strike/out count
  - Hockey: rink shot map
  - F1: podium, every session's results and the championship standings
