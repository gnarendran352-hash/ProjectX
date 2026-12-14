# ABC Veterinary AI Platform

A static marketing and product website for the **ABC (Antibiotic Check) Veterinary AI Platform** — an AI-powered livestock monitoring and milk-safety system that helps farmers, veterinarians, collectors and sellers guarantee residue-free dairy products across the supply chain.

## Overview

The site presents the platform's value proposition, architecture, user roles, AI features and app screenshots, and links visitors to the mobile APK and the web dashboard.

## Features

- Responsive, mobile-first layout with an accessible slide-in navigation menu
- Animated statistics counters and scroll-reveal sections
- Light/dark theme toggle that remembers the visitor's preference
- Screenshot gallery with a keyboard-navigable lightbox
- FAQ accordion, contact form validation and cookie consent banner
- Search-engine metadata (Open Graph, Twitter cards, sitemap, robots)
- Offline-friendly: core assets are cached by a service worker

## Tech Stack

- **HTML5 / CSS3 / vanilla JavaScript** — no build step required
- **Firebase** (Analytics + Hosting)
- **Font Awesome** icons and **Poppins** typeface

## Project Structure

```
.
├── index.html          # Main landing page
├── 404.html            # Branded not-found page
├── style.css           # Global styles and responsive rules
├── script.js           # UI interactions (nav, sliders, counters, theme)
├── sw.js               # Service worker for offline caching
├── assets/
│   ├── images/         # Hero, architecture and photo assets
│   └── screenshots/    # App screenshots used in the gallery
├── robots.txt
├── sitemap.xml
├── firebase.json       # Firebase Hosting configuration
└── .firebaserc         # Firebase project binding
```

## Getting Started

The project is plain static files, so it can be served by any static web server. For example:

```bash
# Using Python 3
python -m http.server 8080

# or using Node.js
npx serve .
```

Then open <http://localhost:8080>.

## Deployment

The site is configured for Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting
```

The production site is hosted at <https://abc-app-1a48d.web.app>.

## License

© 2026 ABC Veterinary AI Platform. All rights reserved.
