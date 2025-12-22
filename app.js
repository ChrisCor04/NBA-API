import express from 'express';
import 'dotenv/config';
import { apiAuth, generateApiKey } from './keygen.js';
import rateLimit from 'express-rate-limit';

const app = express();
const port = 3000;

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100 
});

app.use("/apiauthkey", limiter);
app.use(express.json());

// Generate API key
app.post('/generate-key', generateApiKey);

app.use(apiAuth);

// Sudo API endpoints
app.get('/get', (req, res) => {
  res.json([
  { id: 1, name: 'LeBron James', team: 'Lakers' },
  { id: 2, name: 'Kevin Durant', team: 'Suns' },
  { id: 3, name: 'Stephen Curry', team: 'Warriors' },
  { id: 4, name: 'Giannis Antetokounmpo', team: 'Bucks' },
  { id: 5, name: 'Nikola Jokic', team: 'Nuggets' },
  { id: 6, name: 'Joel Embiid', team: '76ers' },
  { id: 7, name: 'Luka Doncic', team: 'Mavericks' },
  { id: 8, name: 'Jayson Tatum', team: 'Celtics' },
  { id: 9, name: 'Jimmy Butler', team: 'Heat' },
  { id: 10, name: 'Kawhi Leonard', team: 'Clippers' },
  { id: 11, name: 'Anthony Davis', team: 'Lakers' },
  { id: 12, name: 'Damian Lillard', team: 'Bucks' },
  { id: 13, name: 'Devin Booker', team: 'Suns' },
  { id: 14, name: 'Ja Morant', team: 'Grizzlies' },
  { id: 15, name: 'Shai Gilgeous-Alexander', team: 'Thunder' }
]);
});

app.get('/get/:id', (req, res) => {
  const id = Number(req.params.id);
  const players = [
  { id: 1, name: 'LeBron James', team: 'Lakers' },
  { id: 2, name: 'Kevin Durant', team: 'Suns' },
  { id: 3, name: 'Stephen Curry', team: 'Warriors' },
  { id: 4, name: 'Giannis Antetokounmpo', team: 'Bucks' },
  { id: 5, name: 'Nikola Jokic', team: 'Nuggets' },
  { id: 6, name: 'Joel Embiid', team: '76ers' },
  { id: 7, name: 'Luka Doncic', team: 'Mavericks' },
  { id: 8, name: 'Jayson Tatum', team: 'Celtics' },
  { id: 9, name: 'Jimmy Butler', team: 'Heat' },
  { id: 10, name: 'Kawhi Leonard', team: 'Clippers' },
  { id: 11, name: 'Anthony Davis', team: 'Lakers' },
  { id: 12, name: 'Damian Lillard', team: 'Bucks' },
  { id: 13, name: 'Devin Booker', team: 'Suns' },
  { id: 14, name: 'Ja Morant', team: 'Grizzlies' },
  { id: 15, name: 'Shai Gilgeous-Alexander', team: 'Thunder' }
];
    const player = players.find(p => p.id === id);
    res.json(player || {});
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});