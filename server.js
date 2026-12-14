const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Guarda temporalmente las llamadas entre jugadores
let signals = [];

app.post('/offer', (req, res) => {
  signals.push({ type: 'offer', ...req.body, time: Date.now() });
  res.sendStatus(200);
});

app.post('/answer', (req, res) => {
  signals.push({ type: 'answer', ...req.body, time: Date.now() });
  res.sendStatus(200);
});

// Los jugadores revisan si alguien les está llamando
app.get('/poll/:player', (req, res) => {
  const player = req.params.player;
  const mine = signals.filter(s => s.to === player);
  signals = signals.filter(s => s.to !== player && (Date.now() - s.time < 30000));
  res.json(mine);
});

app.get('/', (req, res) => res.send('Servidor de voz activo'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Listo en puerto ' + PORT));