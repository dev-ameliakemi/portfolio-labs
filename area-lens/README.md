# Area Lens

AI-powered neighbourhood intelligence for making better housing decisions.

> **On this repository:** Area Lens was originally explored as a product
> prototype using AI-assisted prototyping tools (Google AI Studio). This
> repository is a subsequent **AI-assisted rebuild created with Claude Code**,
> turning the original concept, product direction and interaction design into a
> working React frontend. It is not the original prototype's source code.

## Overview

Area Lens helps people answer one question before they rent or buy: **"Is this
the right area for me to live?"** Instead of listing houses, it evaluates the
*neighbourhood* — safety, power, flood risk, commute, schools, healthcare and
more — and turns those signals into a single, comparable score, quiet AI
predictions, and recommendations tailored to what each person cares about.

The interface is deliberately calm and premium (an Airbnb-style light theme):
the AI works in the background — no chatbot, no prompt box — so it reads as a
polished property-intelligence product, not an "AI app".

## The Problem

Finding a good home isn't just about the apartment. People routinely discover
problems only *after* moving in — flooding, unreliable electricity, bad
drainage, heavy traffic, long commutes, weak internet, or a lack of nearby
schools, markets and healthcare. Those surprises are costly and hard to reverse.

## The Approach

Bring neighbourhood-level intelligence forward, before the decision:

- Score every area from many indicators, so places are **comparable**.
- Show each indicator's **current status, recent trend, an AI prediction and a
  confidence level** — not just a number.
- Let people **filter by what matters to them** and rank areas by fit.
- Keep the AI invisible: it powers the scores, predictions and matches quietly.

## What I Built

A responsive, multi-page React application with a top-nav (Airbnb-style) layout
and realistic Nigerian data for nine Lagos neighbourhoods:

- **Explore Map (home)** — a full-screen **interactive Leaflet map** of Lagos
  with **toggleable data layers** (overall, safety, flood, electricity, traffic,
  transport, fibre, noise, water) that recolour the neighbourhood pins, and a
  floating area card (score, key indicators, quick actions) for the selected
  area.
- **Area report** — an overall score, **16 neighbourhood indicators**, each with
  status, a 12-month trend sparkline, an AI prediction and a confidence meter;
  AI future predictions; a **commute simulator** (predicted times by driving,
  BRT, ride-hailing, cycling and walking); a **daily-living radar** across eight
  quality-of-life dimensions; nearby essentials; and a rental-trend chart.
- **Lifestyle Match** — pick priorities or a persona, and areas are ranked by a
  compatibility score with matched highlights.
- **Compare Areas** — two areas head-to-head across every indicator, with an AI
  recommendation summarising the trade-offs.
- **Saved & Alerts** — save neighbourhoods (persisted in the browser) and see
  alerts for them, with a proper empty state.

The charts (score rings, sparklines, the daily-living radar) are hand-built with
SVG; the map uses Leaflet with OpenStreetMap/CARTO tiles.

## My Role

- Product design
- UX
- UI
- Frontend development
- AI-assisted engineering

## Built With

- React + TypeScript
- Vite
- Tailwind CSS
- React Router
- Leaflet + React-Leaflet (interactive map, OpenStreetMap/CARTO tiles)
- Framer Motion (subtle transitions)
- Lucide (icons)
- Claude Code (AI-assisted engineering)

## Design / Prototype

- Portfolio: [View Area Lens on my portfolio](https://ameliaoluwakemi.com/labs)
- Prototype: [View the original prototype](https://ai.studio/apps/4c9befa5-dc3c-48ca-875c-86c91dca7c21)

## Implementation Notes

- **Derived scoring.** Each area's overall score is a weighted average of its
  indicators (see `src/data/neighbourhoods.ts`), so the headline number is
  explainable rather than arbitrary.
- **Deterministic mock data.** Trend histories and confidence values are
  generated from a small seeded PRNG (`src/lib/prng.ts`), so the data is
  realistic yet stable across reloads — no random flicker.
- **A single tone system.** Every indicator is normalised to "higher is better"
  and mapped to a safe / moderate / high tone (`src/lib/tone.ts`), which drives
  colours consistently across bars, badges, rings and the map.
- **Reusable primitives.** `ScoreRing`, `ScoreBar`, `Sparkline`, `RadarChart`,
  `Chip`, `Card` and `Panel` are composed across every page.
- **Accessible patterns.** Semantic HTML, `meter`/`aria` roles on score bars,
  keyboard-focusable map pins, stretched-link cards (no nested interactives),
  and a reduced-motion-friendly build.
- **Real interactive map.** Neighbourhoods are plotted on a Leaflet map with
  OpenStreetMap/CARTO tiles; pins recolour by the active data layer and the map
  recentres on the selected area. Tiles are free and need no API key (they do
  require a network connection at runtime).
- **Persistent state.** Saved areas are stored in `localStorage` via a small
  React context, with safe fallbacks when storage is unavailable.

## AI-Assisted Development

This implementation was developed with Claude Code as an AI-assisted engineering
workflow. The product direction, UX, interaction model and visual intent were
defined from the original prototype and design exploration, while Claude Code
was used to accelerate implementation and iteration.

## Status

**Prototype / experiment (WIP).** A working frontend with realistic mock data;
it is not connected to live data sources. The map is a real Leaflet map, but the
neighbourhood scores, predictions and alerts plotted on it are illustrative.

## Running locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
```
