# IoT Device Management Platform

A real-time IoT device monitoring dashboard built with **React + TypeScript + Recharts**.

> 🔗 **Live Demo:** [luoming-lot.github.io/iot-platform](https://luoming-lot.github.io/iot-platform/)

## Features

- Real-time device status monitoring (Online / Offline / Alerts)
- Animated stat counters with live data updates
- Temperature & humidity trend charts (Recharts)
- Device management table with search and detail modal
- Dark theme UI, fully responsive

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 19, TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | Lucide React |

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Project Structure

```
src/
  components/     # Header, StatsRow, ChartArea, DeviceTable, DeviceModal
  data/           # Mock device data + real-time simulation hook
  App.tsx         # Root layout and tab routing
  main.tsx        # Entry point
```

## License

MIT
