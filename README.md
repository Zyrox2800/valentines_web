# Valentine's Interactive Website

[![Website checks](https://github.com/Zyrox2800/valentines_web/actions/workflows/checks.yml/badge.svg)](https://github.com/Zyrox2800/valentines_web/actions/workflows/checks.yml)

An eight-stage browser experience featuring a quiz, animated reveal, optional memory photos, date planner and final message. Built with vanilla HTML, CSS and JavaScript; no build step or backend required.

## Run locally
Download or clone this repository and open index.html in a modern browser. For a local web server, run `python -m http.server 8000` in the repository folder and open http://localhost:8000.

## Personalise
Edit config.js to set sender, recipient, quiz questions and optional photo paths. Each question needs four options, a zero-based correctIndex and four matching feedback strings. The included names and questions are fictional examples. The heart illustration is used when no photos are configured. Review index.html for additional message text before sharing.

Do not commit real names, private photos or personal messages to a public repository unless everyone involved consents. Previous commits may still contain original personal text.

## Features
- Optional full screen; normal browser mode supported.
- Quiz with feedback, reveal, celebration and date planner.
- Both Yes and No responses are respected.
- Debug panel disabled by default; add ?debug=1 to the URL for development.
- Keyboard focus styles and reduced-motion CSS.

## Publish on GitHub Pages
After merging, open Settings > Pages > Build and deployment, choose Deploy from a branch, main and / (root), then Save. GitHub will show the live address. This repository does not yet have a verified live deployment.

## Dependencies
Google Fonts and Font Awesome are loaded from external CDNs. Optional sound effects load from Mixkit. These resources require internet access and are subject to their own terms. Review their licences before redistributing assets.

## Tests
Run `node --test tests/config.test.cjs` with Node.js 20+. CI checks JavaScript syntax and sample configuration. Manually test every screen, mobile layout, keyboard navigation, and both final answers before publishing.

Made by Zyrox2800.
