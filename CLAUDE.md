# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site served by GitHub Pages from the `main` branch (repo name `azim-1903.github.io` → published at `https://azim-1903.github.io`). Pushing to `main` deploys.

It is a plain static site: no build step, package manager, framework, linter or tests.

- `index.html` — single page; header nav links to in-page anchors (`#about`, `#projects`, `#contact`) that must match the `<section id>`s.
- `styles.css` — all styling; minimalist look (white background, `#222` text, `#0078d7` accent on hover, content column capped at `max-width: 600px`).
- `script.js` — loaded at the end of `<body>`; currently an empty placeholder for future interactivity.

## Running locally

Open `index.html` directly in a browser, or serve the folder (e.g. `python -m http.server 8000`) and visit `http://localhost:8000`.

## Known placeholder content

The About and Projects sections still contain template text, and the contact `mailto:` href (`your.email@example.com`) does not match the displayed address — keep the href and link text in sync when editing it.
