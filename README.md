# Dietixa

Dietixa is a dietitian platform for patient records, diet plans, and day-to-day clinical workflows.

## Prerequisites

- Node.js 22+
- npm 10+

## Setup

```bash
npm ci
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use the dietitian workspace.

## Quality checks

```bash
npm run lint
npm test
npm run build
```

## Cloud Agent environment

This repository includes `.cursor/environment.json` for Cursor Cloud Agents. The install script refreshes dependencies; the dev server runs in a named terminal on port 3000.
