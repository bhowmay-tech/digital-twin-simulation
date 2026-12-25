# Digital Twin Simulation Platform

![Digital Twin Simulation Platform Preview](./assets/preview.svg)

> **Cyber-Physical Systems (MAJOR PROJECT 10)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Physical industrial assets and EV powertrains suffer unexpected downtime when thermal/vibration wear goes unmonitored.

## Solution

Maintains a real-time digital twin state stepping temperature, power draw, vibration amplitude, and wear via differential equations, supports fault injection (Overheat, Bearing Wear, Load Spike), and computes Remaining Useful Life (RUL) predictions.

## Key Features

- Continuous differential state physics simulation
- Fault injection controls (Normal, Overheat, Bearing Wear, Load Spike)
- Predictive maintenance Health Index & RUL hours estimate
- Live SVG telemetry trendlines
- REST simulation step API

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Physics Simulation**
- **Predictive Maintenance**
- **SVG Telemetry**
- **REST API**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/digital-twin-simulation.git
cd digital-twin-simulation
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4210** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4210` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
