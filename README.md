# Utsav 2027: Responsive College Event Portal

## Overview
A front-end portal for a three-day college festival with event information, registration, schedules and announcements.

## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), JavaScript (DOM manipulation, events, localStorage).

## Features
- Homepage with announcements
- Event listings with category filter buttons
- Registration form with basic HTML validation
- Day-wise schedule
- Gallery (placeholder boxes) and contact page
- Mobile-friendly layout with a wrapping navigation bar

## Files
- `index.html`: page structure
- `style.css`: design and responsive rules
- `script.js`: page switching, filters and forms

## Run locally
Open `index.html` in a browser.

## Host on GitHub Pages
1. Create a public repository and upload these files to its root.
2. Go to Settings > Pages, choose "Deploy from a branch", select `main` and `/ (root)`, then save.
3. Live link: https://agustaura.github.io/college-event-portal/

## Test cases
| Action | Expected result |
|---|---|
| Submit an empty form | Browser asks to fill the field |
| Enter a 5-digit phone number | Browser asks for the correct format |
| Click Register on an event card | Form opens with that event selected |
| Narrow the window below 600px | Navigation is centred and cards stack |

## Limitations and future scope
There is no backend: registrations stay in the visitor's browser and contact messages are not sent. A database and admin panel could be added.
