# FLAPPY-BIRD-

A full-stack **Flappy Bird** web application featuring a smooth React + Tailwind CSS frontend, a real-time Node.js + Express + Socket.io leaderboard backend with MongoDB support (and an automatic in-memory fallback), and a `cpp-engine` module.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express%20%2B%20Socket.io-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)

---

## ✨ Features

- **Responsive Arcade Gameplay**: Smooth physics loop (`useGameEngine`), animated bird rotation, scrolling pipes, local best-score persistence, and keyboard (`Space` / `ArrowUp`) or click/tap controls.
- **Real-Time Leaderboard & Stats**: Express + Socket.io backend (`POST /api/score`, `GET /api/leaderboard`, `GET /api/stats`) broadcasts new scores live to connected clients via WebSockets (`newScore`).
- **Zero-Config Database Fallback**: Connects to MongoDB via `MONGO_URI` when configured, or automatically falls back to an in-memory store so the backend works out of the box.
- **Modular Architecture**: Separated into `frontend/`, `backend/`, and `cpp-engine/`.

---

## 📁 Project Structure

```text
FLAPPY-BIRD-/
├── README.md
├── .gitignore
├── backend/                  # Express + Socket.io + Mongoose API server
│   ├── package.json
│   └── server.js             # REST endpoints & WebSocket score broadcasting
├── cpp-engine/               # C++ game engine module
└── frontend/                 # React + Vite + Tailwind CSS client
    ├── package.json
    └── src/
        ├── App.jsx           # Main game loop, controls & UI states
        ├── components/       # Bird, Pipe, ScoreBoard, MainMenu, GameOver, Navbar
        ├── hooks/            # useGameEngine custom hook
        └── services/         # Backend API client
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** (optional — if `MONGO_URI` is not set, an in-memory score store is used)

### 1. Start the Backend Server (Port `5000`)

```bash
cd backend
npm install
npm run dev
```

#### Optional: Environment Variables (`backend/.env`)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 2. Start the Frontend Client (Port `5173`)

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser and press `Space`, `ArrowUp`, or click to start flying!

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/leaderboard` | Returns the top 10 scores |
| `POST` | `/api/score` | Saves a `{ playerName, score }` entry and emits `newScore` via Socket.io |
| `GET` | `/api/stats` | Returns `{ totalGames, highestScore }` |
