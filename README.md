# ANIMEVERSE ✦

A responsive, dark-themed anime discovery and review website. Built with vanilla HTML, CSS and JavaScript.

## Features

- Browse a curated starter catalog of anime.
- Search titles and filter by genre.
- Community-style ranking with average scores from reviews saved in the current browser.
- Submit reviews with a 1–10 rating.
- Character matchup poll: Lelouch vs Light.
- Responsive layout for desktop, tablet and mobile.
- LocalStorage persistence for reviews and poll votes.

## Run locally

No build tools or package installation are required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can use the VS Code Live Server extension.

## Deploy with GitHub Pages

1. Open the repository **Settings**.
2. Select **Pages** in the sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Save and wait for the deployment workflow to finish.

Your site should then be available at:

`https://benhudx-ai.github.io/animeverse/`

## Project structure

```
animeverse/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Notes

- Reviews and votes are stored locally in the visitor's browser. They are not shared between visitors or devices.
- The starter catalog and displayed baseline scores are demo content, not live ratings.
- This is a front-end MVP. A shared community needs a backend/database and user authentication.
- Anime titles and descriptions are for discovery/demo purposes. Add official artwork only when you have permission or a suitable licensed source.

## Roadmap ideas

- Connect AniList API for live anime metadata.
- Add user accounts and a shared database for reviews.
- Add character profiles and multi-attribute comparison charts.
- Add moderation, pagination and sorting options.

---
Made with ✦ for anime fans.
