# Todo List App (Next.js)

A simple todo list built with [Next.js](https://nextjs.org/) (App Router), React and Tailwind CSS.

## Features

- Add, edit and delete tasks
- Tasks are saved to `localStorage`, so your list survives a page refresh
- IDs are generated automatically — no more typing an "Id" by hand
- Empty / whitespace-only tasks are rejected with a helpful message
- Press **Enter** to add or update a task; **Cancel** exits edit mode
- Editing a task highlights it and swaps the button to "Update Task"
- Empty state message when there are no tasks
- Accessible labels on inputs and buttons, and stable React keys
- Responsive layout that works on mobile

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Runs the production build |
| `npm run lint` | Runs ESLint |

## Project structure

```text
src/app/page.tsx      Todo list UI and state
src/app/layout.tsx    Root layout and metadata
src/app/globals.css   Tailwind directives
```
