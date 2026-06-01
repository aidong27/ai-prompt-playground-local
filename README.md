# AI Prompt Playground Local

A local-first prompt management and experimentation playground for AI power users. It runs fully in the browser, stores prompt data in `localStorage`, and does not call OpenAI, Claude, Gemini, Grok, or any third-party API by default.

## Why Local-First

Prompt libraries often contain private project context, internal code names, customer notes, research fragments, and personal workflow patterns. This project treats those prompts as local user data first:

- Data is saved in the current browser by default.
- No backend is required.
- No external AI provider is called by default.
- JSON import and export keep the user in control of backups and migration.

## Features

- Prompt cards with title, preview, tags, use case, rating, and update time.
- Create, edit, duplicate, delete, and copy prompts.
- Search by title and body.
- Filter by tag, use case, and rating.
- Sort by rating or updated time.
- Built-in template gallery with 8 starter prompts.
- Variable placeholders such as `{{project_name}}`, `{{tech_stack}}`, and `{{output_format}}`.
- Live final prompt preview with user-provided variable values.
- Import and export all prompts as JSON.
- Local privacy notice, dark mode, responsive layout, and demo data reset.

## Screenshot

Screenshot placeholder:

![AI Prompt Playground Local screenshot](./docs/screenshot-placeholder.svg)

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages

For GitHub Pages under the repository path, build with the Pages base path:

```bash
npm run build:pages
```

Then deploy the generated `dist` directory with GitHub Pages. A common path is:

1. Open the repository settings on GitHub.
2. Go to Pages.
3. Choose GitHub Actions or upload/deploy the `dist` output with your preferred Pages workflow.

## Data Privacy

All prompt data is stored in the current browser's `localStorage` under project-specific keys. The app does not upload prompts to a server, does not include real API keys, and does not make default external AI API requests.

Exported JSON files are plain local backups. Treat them with the same care as any other file containing private prompts or project context.

## Tech Stack

- Vite
- React
- TypeScript
- Plain CSS
- localStorage
- ESLint
- GitHub Actions with Node 20

## Roadmap

- Optional IndexedDB storage adapter for larger libraries.
- Prompt version history and diff view.
- Saved variable sets per project.
- Markdown rendering preview.
- Local-only encrypted export files.
- Optional provider adapters for OpenAI, Claude, Gemini, or local models.
- GitHub Pages deployment workflow.

## License

MIT
