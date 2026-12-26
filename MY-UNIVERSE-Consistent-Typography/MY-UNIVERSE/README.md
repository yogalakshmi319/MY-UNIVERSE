# MY UNIVERSE
Local personal workspace prototype. Requires Node.js 18 or newer. No MongoDB or npm dependencies required.

## Run
Extract the ZIP, open the MY-UNIVERSE folder in VS Code, then run `npm start`. Open http://localhost:5000. Register with an email and a password of at least 8 characters, then log in. To run automated isolated API tests, run `npm test` (no user data is changed).

## Included
Task, expense, bill, appointment, calendar, notes, habit and study records (create/list/delete); document upload/download/delete (15 MB); local community chat; Open-Meteo weather lookup (internet required); local audio player; rule-based planner assistant; animated aura preview and planet preview. Data is stored in data/store.json and data/uploads. Back up the data folder before changing projects. Sessions expire on server restart. This version uses a new password format and does not automatically migrate accounts from older builds.

## Testing
`npm test` exercises homepage, registration, duplicate registration, login, access control, CRUD for eight record modules, document upload/download/delete, chat and logout in a temporary directory. JavaScript syntax checked. Browser interactions, live weather, audio playback and visual rendering require manual browser verification. AI is rule-based, not a generative model; anime and 3D world are previews, not full editors. Tamil translation and PWA are not implemented. Intended for local use, not public deployment.
