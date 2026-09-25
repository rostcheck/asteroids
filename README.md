# Asteroids

A classic Asteroids arcade game in the browser with persistent high scores.

## How to run

```bash
npm install
npm start
```

The server listens on `PORT` (env var) or **3000** by default. Open the game at `http://127.0.0.1:<port>/` in a browser.

## How to play

| Control        | Action       |
|----------------|--------------|
| LEFT / RIGHT   | Rotate ship  |
| UP             | Thrust       |
| SPACE          | Fire bullet  |
| R (game over)  | Restart      |
| ENTER (start)  | Begin game   |

Press **ENTER** on the title screen to start.

## Scoring

Score is earned by destroying asteroids:

- **Large asteroid** (first hit splits it into 2 medium): **1 point**
- **Medium asteroid** (hit splits into 2 small): **2 points**
- **Small asteroid** (destroyed on hit): **3 points**

You have **3 lives**. An asteroid hitting your ship costs one life. When all lives are lost, the game ends and your score is shown. You can save your name and score to the persistent high-score table, then press **R** to play again.

When all asteroids in a wave are destroyed, a new wave spawns with more asteroids.

## Architecture

Single Node.js/Express server serves both the game page and the scores API:

- `GET /scores` — returns the top 10 scores as JSON
- `POST /scores` — saves a score (`{ "name": "string", "score": integer }`)

Scores are stored in `scores.json` on disk and survive server restarts. All page URLs are relative so the game works behind a path-prefix proxy. CORS is enabled for cross-origin embedding.

## Hosting constraints

- No external CDN, fonts, or third-party scripts
- No cookies, localStorage, or sessionStorage required
- All assets served locally by the Express server
- Works in a CSP sandbox with opaque origin
