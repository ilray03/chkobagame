# Chkoba Café — Authentic Tunisian Card Game

Play traditional **40-card Tunisian Chkoba** directly in your browser, install it offline on **PC, Android, and iPhone (PWA)**, or download the **Portable Offline HTML / Windows (.exe) / Android (.apk)** editions.

## Features
- **Game Modes**:
  - **1v1 vs Smart AI** (Easy, Medium, Hard)
  - **2v2 vs Bots** (You + AI Partner vs 2 AI Opponents)
  - **Local Pass & Play** (1v1 or 2v2 on the same device with turn privacy screen)
  - **Online Multiplayer with Friends** (1v1 or 2v2 via 4-digit Room Code using PeerJS / WebRTC — works directly on GitHub Pages without a separate backend)
- **Authentic Tunisian Rules**:
  - 40-card deck: **Dinari**, **Kopa**, **Spada**, **Bastoni** (values 1–10)
  - Exact single-card match priority, multi-card sum captures, and **Chkoba (+1)** sweep rule (excluding the final play of a round)
  - Full round breakdown: **Carta**, **Dinari**, **El Hayya (7 of Dinari)**, **El Bermila (7s & 6s)**, and **Chkobet**
  - Configurable target score: **11** or **21** points
- **Procedural Web Audio Sound Effects**:
  - Synthesized card shuffle, deal, drop, capture snap, **El Hayya** golden chord, **Chkoba** celebratory fanfare, and victory/round jingles with volume & mute controls
- **Trilingual UI**: English, Français, and Tunisien / العربية (with RTL layout)
- **Download Hub for PC & Phone**:
  - Installable **PWA** (Chrome, Edge, Android, iOS Safari)
  - Single-file **Portable Offline HTML** (`Chkoba-Offline.html`)
  - **Electron** Windows `.exe` & **Capacitor** Android `.apk` GitHub Actions build workflows

## Play & Download
- **Web App & Download Page**: `https://ilray03.github.io/chkobagame/`
- **GitHub Releases (Windows .exe & Android .apk)**: `https://github.com/ilray03/chkobagame/releases`

## Local Development
```bash
npm install
npm run dev
```

## Build & Test
```bash
npm test
npm run build
```
