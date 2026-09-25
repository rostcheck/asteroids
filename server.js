const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 3000;
const SCORES_FILE = path.join(__dirname, 'scores.json');
const MAX_SCORES = 10;
const MAX_NAME_LENGTH = 50;
const MAX_SCORE_VALUE = 999999;

app.use(cors());
app.use(express.json());

function loadScores() {
  try {
    const data = fs.readFileSync(SCORES_FILE, 'utf8');
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed)) return parsed;
  } catch {}
  return [];
}

function saveScores(scores) {
  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2), 'utf8');
}

if (!fs.existsSync(SCORES_FILE)) {
  saveScores([]);
}

app.get('/scores', (_req, res) => {
  const scores = loadScores();
  res.json(scores);
});

app.post('/scores', (req, res) => {
  const { name, score } = req.body;

  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'Name is required and must be a non-empty string.' });
  }
  if (name.trim().length > MAX_NAME_LENGTH) {
    return res.status(400).json({ error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` });
  }
  if (typeof score !== 'number' || !Number.isInteger(score) || score < 0) {
    return res.status(400).json({ error: 'Score must be a non-negative integer.' });
  }
  if (score > MAX_SCORE_VALUE) {
    return res.status(400).json({ error: `Score must be ${MAX_SCORE_VALUE} or less.` });
  }

  const scores = loadScores();
  const entry = {
    name: name.trim(),
    score,
    date: new Date().toISOString()
  };

  scores.push(entry);
  scores.sort((a, b) => b.score - a.score);
  const trimmed = scores.slice(0, MAX_SCORES);
  saveScores(trimmed);
  res.status(201).json(entry);
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Asteroids server listening on http://127.0.0.1:${PORT}`);
});
