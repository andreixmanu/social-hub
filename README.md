# Social Hub

A lightweight party game app built with [Expo](https://expo.dev) and React Native. Create a group of players, pick a game, and swipe through prompts turn by turn.

## Screenshots

| Home | Group Setup | Truth or Dare | Settings |
| :---: | :---: | :---: | :---: |
| ![Home](assets/screenshots/home.png) | ![Group Setup](assets/screenshots/group.png) | ![Truth or Dare](assets/screenshots/game.png) | ![Settings](assets/screenshots/settings.png) |

## Games

- **Truth or Dare** — Choose between truth questions and dare challenges.
- **Never Have I Ever** — Swipe through group prompts one player at a time.
- **Would You Rather** — Pick between two choices each turn.
- **Do You Press the Button?** — Decide whether the trade-off is worth pressing.

## Features

- Add, remove, or clear players in a shared group
- Randomized prompts that avoid repeating back-to-back
- Themes (`Ocean`, `Sunset`, `Forest`, `Classic`, `Minimal`) with light/dark variants and accent colors saved locally

## Run Locally

```bash
bun install
bun start
```

Or with npm:

```bash
npm install
npx expo start
```

You can also target a specific platform with `npm run android`, `npm run ios`, or `npm run web`.
