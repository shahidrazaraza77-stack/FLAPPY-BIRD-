require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http');
const { Server } = require('socket.io');

const Score = require('./models/Score');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Fake in-memory DB fallback if MongoDB is not provided
let memoryScores = [];
const MONGO_URI = process.env.MONGO_URI;

if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('No MONGO_URI provided. Using in-memory store for scores.');
}

// Routes
app.get('/api/leaderboard', async (req, res) => {
  try {
    if (MONGO_URI) {
      const topScores = await Score.find().sort({ score: -1 }).limit(10);
      return res.json(topScores);
    } else {
      const sorted = [...memoryScores].sort((a, b) => b.score - a.score).slice(0, 10);
      return res.json(sorted);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

app.post('/api/score', async (req, res) => {
  try {
    const { playerName, score } = req.body;
    
    if (!playerName || typeof score !== 'number') {
      return res.status(400).json({ error: 'Invalid input' });
    }

    let savedScore;
    if (MONGO_URI) {
      const newScore = new Score({ playerName, score });
      savedScore = await newScore.save();
    } else {
      savedScore = { playerName, score, date: new Date(), _id: Date.now().toString() };
      memoryScores.push(savedScore);
    }

    // Broadcast update via WebSocket
    io.emit('newScore', savedScore);
    res.status(201).json(savedScore);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save score' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    if (MONGO_URI) {
      const count = await Score.countDocuments();
      const topScore = await Score.findOne().sort({ score: -1 });
      res.json({ totalGames: count, highestScore: topScore ? topScore.score : 0 });
    } else {
      const count = memoryScores.length;
      const topScore = memoryScores.reduce((max, s) => s.score > max ? s.score : max, 0);
      res.json({ totalGames: count, highestScore: topScore });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});