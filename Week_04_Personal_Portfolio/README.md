# portfolio

Personal portfolio, Part 4 of 4: plain HTML5, styled with Tailwind CSS (Play CDN), with vanilla JavaScript modules. Content comes from data, and a live section pulls from GitHub.

Pages: `index.html`, `about.html`, `projects.html`.

## Features

- **Data-driven projects:** projects live in `data/projects.json` and are drawn by `renderProjects` in `js/render.js`. To add a project, add an object to the JSON file. No HTML changes are needed.
- **Category filters:** the filter buttons are generated from the categories in the JSON, so a new category gets its own button automatically. Filtering re-renders the cards, and a status line shows how many are visible.
- **GitHub section:** `fetchRepos` in `js/api.js` pulls my six most recently pushed public repositories from the GitHub API and draws them as cards.
- **Loading, error and empty states:** every fetch (projects and repositories) shows a loading message, a clear error with a "Try again" button, or an empty message. Failed requests, timeouts (8 seconds), bad JSON, a missing GitHub user and GitHub rate limits each get a readable message.
- **Remembered choices:** the light/dark theme and the last-used project filter are saved in `localStorage`. Storage access is wrapped in `try/catch`, so the site still works if storage is blocked.
- **Mobile menu:** a Menu button on small screens with `aria-expanded`; Escape closes it and returns focus to the button.
- **Light/dark theme:** a toggle that switches the `dark` class on `<html>`, defaulting to the system preference.
- **Contact form validation:** required fields, a valid email, minimum message length and an optional phone pattern, with an error message beside each field.
- **Back-to-top button:** appears after scrolling 300px.

## Code organisation

| File | Job |
| --- | --- |
| `js/main.js` | Entry point: loads data, wires up filters, starts each section |
| `js/api.js` | `fetchProjects` and `fetchRepos`, with safe error handling |
| `js/render.js` | One render function per section, plus loading/error/empty states |
| `js/storage.js` | Safe `localStorage` helpers for theme and filter |
| `js/ui.js` | Theme toggle, mobile menu, form validation, back-to-top |
| `js/config.js` | Your GitHub username and the number of repos to show |

## Setup

1. Open `js/config.js` and set `GITHUB_USERNAME` to your GitHub username.
2. Run the site from a local server, not by double-clicking the files. Browsers block ES modules and `fetch` on `file://` URLs. For example: `npx serve` in this folder, or the VS Code "Live Server" extension.
3. Deploy with GitHub Pages or Vercel, which both serve the files over HTTPS.

## Adding a project

Add an object to `data/projects.json`:

```json
{
  "id": "my-new-project",
  "title": "My New Project",
  "description": "One or two sentences about it.",
  "category": "websites",
  "tech": ["HTML", "Tailwind CSS"],
  "url": "https://example.com"
}
```

`url` can be `null` if there is no link yet.

Screenshots from Week 2 are in `screenshots/`.
