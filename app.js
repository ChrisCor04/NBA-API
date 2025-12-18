import express from 'express';
import 'dotenv/config';
import { apiAuth, generateApiKey } from './keygen.js';
import rateLimit from 'express-rate-limit';

const app = express();
const port = 3000;

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use("/apiauthkey", limiter);
app.use(express.json());

app.post('/generate-key', generateApiKey);

app.use(apiAuth);

app.get('/get', (req, res) => {
  res.json([
    { id: 1, name: 'Lebron James', team: 'Lakers' },
    { id: 2, name: 'Kevin Durant', team: 'Rockets' },
    { id: 3, name: 'Stephen Curry', team: 'Warriors' }
  ]);
});

app.get('/get/:id', (req, res) => {
  const id = Number(req.params.id);
  const players = [
    { id: 1, name: 'Lebron James', team: 'Lakers' },
    { id: 2, name: 'Kevin Durant', team: 'Rockets' },
    { id: 3, name: 'Stephen Curry', team: 'Warriors' }
    ];
    const player = players.find(p => p.id === id);
    res.json(player || {});
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});