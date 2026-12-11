# MetaDex – Competitive Pokémon Team Builder & Chatbot

MetaDex is a Pokémon team builder with an AI coach. You can search any Pokémon through the [PokéAPI](https://pokeapi.co/), build a team of up to six, and customize each member. The end goal is a chatbot trained on competitive Pokémon that evaluates your team and suggests improvements. Think of it as a Pokédex that knows the meta.

> **Status:** Early development. The frontend team builder works; the backend, database and chatbot are planned.

## Features

### Working now
- **Search by name.** Look up any Pokémon through the PokéAPI (not case sensitive), with loading and "not found" states.
- **Team building.** Add Pokémon to a team of up to **6**. Duplicates are blocked.
- **Typing display.** Each team member shows its type(s).
- **Customization.** Click a team member to open its panel and choose one of its abilities.
- **Saved teams.** Your team is stored in `localStorage`, so it stays after a page refresh.

### Planned
- More customization: held items, natures and movesets (already in the data model)
- Backend API (Node.js + Express) with PostgreSQL for saving teams to accounts
- AI chatbot that rates a team's competitive strength, points out weaknesses (type coverage, roles, synergy) and suggests changes
- Better UI and styling

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19 + TypeScript, built with Vite |
| Backend  | Node.js + Express + TypeScript *(planned)* |
| Database | PostgreSQL *(planned)*              |
| Data     | [PokéAPI](https://pokeapi.co/)      |

## Project Structure

```
pokemon-competitive-team-builder/
├── backend/                 # Express API (not started yet)
└── frontend/
    └── src/
        ├── App.tsx          # Search, team list and customization panel
        ├── teamSelector.tsx # useTeam hook: add/remove/customize, localStorage
        ├── types/
        │   └── pokemon.ts   # Pokemon interface
        └── main.tsx         # App entry point
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or newer recommended)
- npm

### Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Then open the URL Vite prints (usually http://localhost:5173).

### Other scripts
| Command           | What it does                        |
|-------------------|-------------------------------------|
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Serve the production build locally  |
| `npm run lint`    | Run ESLint                          |

## How to Use
1. Type a Pokémon's name (e.g. `garchomp`) and press **Search**.
2. Click **Add to Team**. A team holds up to 6 Pokémon, with no duplicates.
3. Click a team member to open **Customize** and pick its ability.
4. Click **Remove** to drop a Pokémon from the team.

Your team is saved automatically in the browser.
