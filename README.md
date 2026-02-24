# Kanban ToDo

A Kanban board app built with Next.js, Material UI, React DnD, and React Query.

## Prerequisites

- Node.js 20+
- pnpm

## Setup

1. Install dependencies:

```bash
pnpm install
```

## Run (Development)

Run app + mock API together:

```bash
pnpm run all
```

- Next.js app: `http://localhost:3000`
- Mock API (json-server): `http://localhost:4000`

Run separately if needed if you have issue with `concurrently`:

```bash
pnpm run mock:api
pnpm run dev
```

## Build and Run (Production)

Build only:

```bash
pnpm run build
```

Start production app only:

```bash
pnpm run start
```

Build and run production app + mock API together:

```bash
pnpm run all:prod
```

## Lint

```bash
pnpm run lint
```

## Screenshot

![Screenshot](screenshot.png)

## Demo Video

<video controls src="video.mp4" title="Title"></video>
