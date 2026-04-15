# Markdown Notes

A fast, browser-based markdown note-taking app with live preview. Write markdown on the left, see the rendered output on the right, instantly. All notes persist in localStorage — no account required.

**Live demo:** [markdown-notes-31o.pages.dev](https://markdown-notes-31o.pages.dev/)

## Features

* **Split-pane editor** — CodeMirror 6 editor on the left, rendered preview on the right
* **Live preview** — preview updates as you type, no save button needed
* **Markdown syntax highlighting** — full markdown grammar support with the One Dark theme
* **GFM support** — tables, fenced code blocks, blockquotes, task lists, and more via `marked`
* **Note management** — create, switch between, and delete notes from the sidebar
* **Auto-save** — every keystroke persists to localStorage automatically
* **Auto-titling** — note titles are extracted from the first `# heading` in your content
* **Dark theme** — Tokyo Night-inspired color palette, easy on the eyes
* **Zero backend** — runs entirely in the browser, deploy as a static site anywhere

## Tech Stack

* **React 19** with TypeScript
* **Vite 8** for build tooling and HMR
* **CodeMirror 6** with `@codemirror/lang-markdown` and `@codemirror/theme-one-dark`
* **marked** for GFM-compliant markdown parsing
* **Tailwind CSS v4** for styling
* **Cloudflare Pages** for hosting

## Local Development

Prerequisites: Node.js 18+ and npm.

```bash
# Clone the repo
git clone <your-repo-url>
cd markdown-notes

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173/`.

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build and deploy to Cloudflare Pages |

## Deployment

The app deploys to Cloudflare Pages as a static site.

### First-time setup

1. Install [Wrangler](https://developers.cloudflare.com/workers/wrangler/) and authenticate:

```bash
npx wrangler login
```

2. The Pages project is configured in `wrangler.toml`. If deploying under a different project name, update the `name` field there.

3. Deploy:

```bash
npm run deploy
```

Wrangler uploads the `dist/` folder to Cloudflare Pages. Each deploy gets a unique preview URL, and the latest deploy becomes the production version.

### CI/CD with GitHub

To auto-deploy on push, connect the repo to Cloudflare Pages through the Cloudflare dashboard:

1. Go to **Workers & Pages** > **Create** > **Pages** > **Connect to Git**
2. Select your repository
3. Set build command to `npm run build` and output directory to `dist`
4. Every push to `main` will trigger a production deploy; PRs get preview deployments

## Project Structure

```
├── public/
│   └── _routes.json          # SPA routing config for Cloudflare Pages
├── src/
│   ├── main.tsx              # App entry point
│   ├── index.css             # Tailwind imports + markdown prose styles
│   ├── App.tsx               # Root component, note state management
│   ├── components/
│   │   ├── Editor.tsx        # CodeMirror 6 wrapper
│   │   ├── Preview.tsx       # Rendered markdown output
│   │   └── NoteList.tsx      # Sidebar with note list and controls
│   └── lib/
│       ├── types.ts          # Note interface
│       └── storage.ts        # localStorage persistence layer
├── wrangler.toml             # Cloudflare Pages config
├── vite.config.ts            # Vite + React + Tailwind
└── package.json
```

## Future Enhancements

* **Cloudflare D1/KV storage** — sync notes across devices instead of localStorage-only
* **Authentication** — Cloudflare Access or a lightweight auth layer for private notes
* **Search** — full-text search across all notes
* **Folders/tags** — organize notes beyond a flat list
* **Keyboard shortcuts** — Ctrl+N for new note, Ctrl+S to force save, etc.
* **Export** — download notes as `.md` files or a zip archive
* **Themes** — light mode toggle and additional editor themes
* **PWA** — offline support with a service worker

## License

MIT
