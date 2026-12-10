# Naman Garg — Full-Stack Portfolio

React (Vite) frontend + Node.js / Express / MongoDB backend. Dark 3D theme,
humanised project visuals, live API data, contact messages, newsletter,
visitor stats and an admin dashboard. Every name shown is **Naman Garg**.

## Structure
```
PortFolio/
├── client/                  # React frontend (Vite)
│   ├── index.html           # HTML shell (separate file)
│   ├── public/Naman_Garg_Resume.pdf
│   └── src/
│       ├── main.jsx  App.jsx
│       ├── styles/          # base.css, projects.css, sections.css (separate CSS)
│       ├── components/      # Navbar, Hero (Three.js), About, Projects,
│       │                    # Skills, Journey, Contact, Footer, ProjectVisuals, Toast
│       ├── pages/           # Home.jsx, Admin.jsx
│       ├── services/api.js  # Axios API layer
│       ├── hooks/           # useReveal
│       ├── utils/tilt.js    # 3D tilt handlers
│       └── data/fallbackData.js
├── server/                  # Express + MongoDB backend
│   ├── server.js  seed.js  store.js
│   ├── config/db.js         # Mongoose connection (lazy, with memory fallback)
│   ├── models/              # Project, Skill, Message, Subscriber
│   ├── routes/              # projects, skills, contact, stats, auth
│   ├── middleware/auth.js   # JWT protection
│   └── data/seedData.js
├── legacy/                  # previous single-file version (backup)
├── docker-compose.yml       # MongoDB in Docker
└── package.json             # root scripts (concurrently)
```

## Libraries
- **Frontend:** react, react-dom, react-router-dom, three (3D hero), axios; dev: vite, @vitejs/plugin-react
- **Backend:** express, mongoose, cors, helmet, morgan, dotenv, express-rate-limit, bcryptjs, jsonwebtoken, validator
- **Root:** concurrently

## Run it
```bash
# 1. Install everything (root + server + client)
npm run install-all

# 2. (Optional) Start MongoDB — without it the API uses in-memory data
docker compose up -d
#    …or point MONGODB_URI in server/.env at MongoDB Atlas / a local mongod

# 3. Configure backend env
cp server/.env.example server/.env   # change JWT_SECRET + ADMIN_PASSWORD!

# 4. (Optional) Seed MongoDB with Naman Garg's projects & skills
npm run seed

# 5. Start both in dev (client :5173 with /api proxy → server :5000)
npm run dev
```
Open http://localhost:5173 — the contact form, newsletter and stats are live.

Production: `npm run build` then `npm start` — Express serves `client/dist` and the API from one port (5000).

## API
| Method | Endpoint | Notes |
|---|---|---|
| GET | `/api/health` | service + storage status |
| GET | `/api/projects` · `/api/projects/:id` | list / one project |
| POST/PUT/DELETE | `/api/projects[/:id]` | admin only (JWT) |
| GET | `/api/skills` | skill groups |
| POST | `/api/contact` | save a contact message (validated) |
| GET | `/api/contact` | admin only — list messages |
| POST | `/api/subscribe` | newsletter signup |
| POST | `/api/visits` | count a visit (once per session) |
| GET | `/api/stats` | visits / messages / subscribers |
| POST | `/api/auth/login` | admin login → JWT (7d) |
| GET | `/api/auth/me` | verify token |

Admin panel: http://localhost:5173/admin — login with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env` (dev default `namanpaota2005@gmail.com` / `admin123` — change it!).

## Notes
- If MongoDB is unreachable the server still runs and serves identical seeded data from memory (see `server/store.js`); connect MongoDB for persistence.
- Mongoose is lazy-loaded in the background so the API starts instantly even if MongoDB/imports are slow.
- Frontend falls back to résumé data in `client/src/data/fallbackData.js` if the API is offline, and the contact form falls back to `mailto:`.
- Content (CGPA 9.17, MANIT Bhopal 2024–2028, ShopSense, PayFlow, MANIT Chat, skills, achievements, contacts) is taken verbatim from `Naman_Garg_Resume.pdf`.
