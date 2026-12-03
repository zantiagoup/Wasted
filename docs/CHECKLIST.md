# Wasted · Final delivery checklist

What the professor asks for (`docs/projectspec.pdf`, transcribed in `SPEC.md`) against what the
repository has. Updated 2026-12-03.

Due dates: **Final 1 Dec** · **Conclusions, presentation and peer grade 3 Dec**.

## Done

### The app (technical requirements)

- [x] Full MERN stack: MongoDB/Mongoose, Express 5, React 19, Node (`models/`, `server.js`, `client/`)
- [x] Error handling: one error middleware in `server.js`, `{ error }` JSON on every route, messages in forms
- [x] Full React: function components, hooks, React Router 7 (`client/src/App.jsx`)
- [x] Security and restricted access: bcrypt, JWT, `requireAuth`, each user sees only their scans
- [x] Data across sessions: users and scans in MongoDB Atlas
- [x] Third-party APIs: Google Gemini (identify the item), SEMADET Jalisco GeoServer (drop-off points)
- [x] RESTful API: `/api/auth`, `/api/users/me`, `/api/scans[/:id]`, `/api/points`
- [x] Create and modify an account: Register, Profile form (`PATCH /api/users/me`)
- [x] CRUD on non-account data: scans (create, read, correct category, delete one or all)
- [x] Public access: https://wasted-webdev-project.onrender.com
- [x] Builds: `npm run build`

### Earlier deliveries that still apply

- [x] Responsive HTML5, wide and mobile, Bootstrap grid
- [x] Hover states and transitions
- [x] Input error logic
- [x] Consistent palette (`design-system/DESIGN_SYSTEM.md`)
- [x] Menu to every section

### Documents

- [x] Unique GitHub repository: `zantiagoup/Wasted`
- [x] Proposal: `entregables/wasted_FixedProposal.pdf`
- [x] Project spec in the repo: `docs/projectspec.pdf` and `SPEC.md`
- [x] In-code documentation: comments on every route, model, service and screen
- [x] Design documents (sketches, diagrams, workflow): `docs/design-documents.html`
- [x] Team development log by day: `docs/DEV_LOG.md`
- [x] Conclusions, sections 1–4 (challenges, changes, reflection): `docs/CONCLUSIONS.md`
- [x] README with screens, API, setup and deploy

## Missing

### Each member must write it (Claude cannot write these for you)

- [ ] **Andres:** personal section in `docs/CONCLUSIONS.md`
- [ ] **Zantiago:** personal section in `docs/CONCLUSIONS.md`
- [ ] **Pedro:** personal section in `docs/CONCLUSIONS.md`, describing the work he did outside git (0 commits)
- [ ] **Andres:** personal dev log for the beta and the final (`dev-logs/`)
- [ ] **Zantiago:** personal dev log for the beta and the final (`dev-logs/`)
- [ ] **Pedro:** personal dev log for the beta and the final (`dev-logs/`)

### Team

- [ ] Presentation in front of the class (3 Dec)
- [ ] Peer critique of the other teams (3 Dec)

### Check before the demo

- [ ] `GEMINI_API_KEY` is set on Render, so scanning works on the live site
- [ ] Drop-off points on the live site: SEMADET may not answer from Render's US servers. If the
      live Result shows no point, demo it from a laptop with `npm start`
- [ ] Wake the Render service a few minutes before presenting (it sleeps after 15 minutes)

### Optional (not required by the spec)

- [ ] Desktop notice, lost when moving to React
- [ ] 3D category illustrations instead of the flat placeholders
