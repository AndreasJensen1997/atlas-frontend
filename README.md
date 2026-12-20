# Atlas (frontend)

**Atlas** is a personal memory and life-organisation app: a small, private encyclopedia of your own life. Instead of keeping memories as separate notes, Atlas lets you write pages about the **chapters, stories, memories, people, places and objects** in your life, and connect them to each other.

This repository is the **React frontend**. The API it talks to lives in the backend repository: [atlas-api](https://github.com/AndreasJensen1997/atlas-api).

## Live site

**https://atlas.app.andreasjensen.dk**

## What you can do

- **Write pages** of six kinds: chapters, stories, memories, artifacts, people and places. Every page can have a title, a subtitle, a description and a photo.
- **Link pages to each other.** Highlight words in a page, link them to another page, and see on the other page where it is mentioned.
- **Explore your atlas** from a dashboard with your latest pages, a random page from your atlas, your writing streak and an "on this day" memory.
- **Get started with a guided tour.** A short interactive onboarding explains how chapters, stories and memories fit together.
- **Make it yours.** Choose between an original and a modern theme, each in light and dark mode, and turn sound on or off.
- **Write with help.** A writing-prompt page gives you ideas when you are stuck on a blank page.

## Built with

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/) (dev server and build)
- [React Router 7](https://reactrouter.com/)
- Plain CSS with CSS variables for the themes (`data-theme` and `data-mode`)
- [Material UI](https://mui.com/) for a few components


## Project structure

```
src/
├── api/          Calls to the backend (fetch client, login, images, resources)
├── components/   Reusable pieces: forms, navbar, pop-ups, onboarding, toasts...
├── hooks/        Small React hooks, such as useFetch
├── pages/        One folder per page (dashboard, overview, detail, edit...)
├── utils/        Helpers: form configs, dates, page lists
├── App.jsx       The routes
└── index.css     Colors and themes
```

Overview, create, detail and edit pages are shared between the six page types. A single config file (`utils/formConfigs.js`) describes the fields of each type.

## Deployment

Every push to `master` triggers a GitHub Actions workflow (`.github/workflows/deploy.yml`) that installs the dependencies, builds the site and copies `dist/` to a DigitalOcean droplet with `rsync`.

## Related

- Backend API: [AndreasJensen1997/atlas-api](https://github.com/AndreasJensen1997/atlas-api)
- Portfolio: https://andreasjensen1997.github.io/Portfolio/

## Status

Atlas is under active development. Planned: search across all pages, a timeline, friends and sharing, and language support.