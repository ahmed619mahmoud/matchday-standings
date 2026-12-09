# Matchday: league standings (demo)

A small React + TypeScript app that builds a league table from match results: points, goal difference, goals scored and a three-match form guide. Add a result and the table recalculates.

**This is a demo project.** Every team and every result is synthetic: invented team names, made-up scores. No backend, no database, no client work.

**Live demo:** https://ahmed619mahmoud.github.io/matchday-standings/

![Matchday demo](screenshots/app.png)

## Run it

```
npm install
npm run dev     # http://localhost:5173
npm test        # unit tests for the standings logic
npm run build   # production build
```

## What it shows

- A typed domain model (`src/types.ts`) and pure standings logic (`src/lib/standings.ts`), unit tested with Vitest
- Sorting by points, then goal difference, then goals scored
- Form guide for the last three matches, and a team filter
- A result form that validates input and recalculates the table in place
- Plain CSS, no UI library: the whole app is React, TypeScript and about 4 kB of stylesheet

## Structure

```
src/
  App.tsx                 page state and layout
  components/
    StandingsTable.tsx    the table
    MatchList.tsx         latest results, filterable by team
    ResultForm.tsx        add a result
  data/synthetic.ts       invented teams and fixtures
  lib/standings.ts        table and form-guide logic
  lib/standings.test.ts   unit tests
  types.ts                shared types
```

## Notes

Built as a demo of how I structure a front-end project: small pure functions for the logic, typed props at the component boundary, tests where a bug would be expensive, and no dependency for something a few lines of CSS can do.
