# Project Spec: Web Development (SDG project)

Source: `docs/projectspec.pdf` (6 pages, as published by the professor), transcribed in full below, followed by a
requirement-by-requirement check of Wasted against it (audited 2026-12-03).

---

## 1. About the Project

### Introduction

The 2030 Agenda for Sustainable Development, adopted by all United Nations Member States in 2015,
provides a shared blueprint for peace and prosperity for people and the planet, now and into the
future. At its heart are the 17 Sustainable Development Goals (SDGs), which are an urgent call for
action by all countries, developed and developing, in a global partnership. They recognize that
ending poverty and other deprivations must go hand-in-hand with strategies that improve health and
education, reduce inequality, and spur economic growth, all while tackling climate change and
working to preserve our oceans and forests.

> Embedded video: "Do you know all 17 SDGs?", United Nations
> (https://www.youtube.com/watch?v=0XTBYMfZyrM)

Every year, the UN Secretary General presents an annual SDG Progress report, which is developed in
cooperation with the UN System, and based on the global indicator framework and data produced by
national statistical systems and information collected at the regional level.

The importance of participation by all actors is emphasized throughout the 2030 Agenda. The
Preamble highlights "a spirit of strengthened global solidarity, focused in particular on the needs
of the poorest and most vulnerable and with the participation of all countries, all stakeholders
and all people."

The 2030 Agenda recalls how the Sustainable Development Goals are "the result of over two years of
intensive public consultation and engagement with civil society and other stakeholders around the
world, which paid particular attention to the voices of the poorest and most vulnerable."

Delivering the SDGs in the next decade will demand ambition, decisiveness and a sense of urgency.
**The Decade of Action for the Sustainable Development Goals will demand the mobilization of
everyone, everywhere, grounded on a level of ambition that supercharges ideas into concrete, bold
and implementable solutions.**

Shaped by their experiences in a rapidly changing world, **young people** possess their own
distinct perspectives on and ideas to address collective challenges. These perspectives often
diverge from those held by previous generations. Integrating them into decision making processes is
important and contributes to achieving the goals of the 2030 Agenda and to delivering on the
necessary systemic transformation as highlighted in the Global Sustainable Development Report
(GSDR) 2023. The GSDR 2023 focuses on accelerating transformation through key entry points, and
fully leveraging the interlinkages between the Sustainable Development Goals and their targets for
transformative change.

### Call to action

This year the project around which you will learn to develop web applications will be aimed to
attack one of the [17 goals](https://sdgs.un.org/goals) that are part of the SDGs. In order to do
so, you first will have to learn about the [2030 agenda](https://sdgs.un.org/2030agenda) for
sustainable development. This document highlights the complex set of situations that the SDGs are
set to solve, and a plan of action that should be followed if we are committed to reach those goals.

### The plan

During this semester you will have to do some initial research on the SDGs and decide which goal is
closer to your heart. Once you have found it, you will have to propose a solution that could be
implemented using web technologies. This proposal should be as ambitious as you want, but you have
to be aware that this is just a semester class, thus I will limit the expectations if the aim is too
high or will raise it if it is too low. The goal of this project is that you become curious about
how web technologies can really impact the life of other people and you become good at doing so in
the best way possible.

If after reading the agenda you are still a bit lost on how could you propose some innovative
application, you may want to look at the goals grouped by [key topics](https://sdgs.un.org/topics),
or you may want to get some inspiration from others by checking
[what other people are doing](https://sdgs.un.org/partnerships).

### Teams and critique

Projects will be done in teams of no more than 3 people. Everyone on the team is expected to work,
and as part of the project delivery there will be **a personal report where you assess your value to
the team and the work done by your peers**.

For the **beta version and final version** there is a **critique component** as part of the grade:
you get access to your peers' work and must comment on it, praising what you liked and showing
opportunity areas. They WILL receive these comments, so make them constructive.

### Every delivery will have to contain

- **Source code repository** (GitHub repo). Unique for the project; repos containing other class
  material will be deducted points.
- **Development log:** a document with the detailed progress of your work **by day** and challenges
  faced and solved. **(by team)**
- **Personal log:** a personal document with a self-assessment of your work and a reflection on
  your peers' work.

### Key dates (suggested)

| Description | Suggested |
|---|---|
| Team members delivery | 17-Aug |
| Proposal delivery | 24-Aug |
| Prototype | 11-Sep |
| Beta-version | 23-Oct |
| Beta-version critique | 29-Oct |
| Final version | 1-Dec |
| Conclusion | 3-Dec |
| Presentation | 3-Dec |
| Peer grade | 3-Dec |

---

## 2. What to deliver

### Team definition

- A list of the members of your team. Final list, no changes later in the semester.

### Project proposal

Document with the proposal, base of the semester's work. Must contain:

- An introduction of the topic.
- The rationale of why you chose the goal.
- The problem you will be trying to solve.
- The basics of the idea, including images or sketches that depict it.
- The potential benefits of the solution.
- Conclusion.

At least 3 pages, in a proper university format. The solution may be "outrageous and bombastic",
but should consider basic features such as **user interaction, data collection, data gathering and
responsiveness**. Third-party sources are allowed as long as they do not solve the whole problem
by themselves.

### Prototype (1st graded delivery)

Basic structure of the whole project; content and layout in place or highlighted. Must include:

- Adaptable website in HTML5 suitable for wide and mobile view at least.
- Bootstrap grid system.
- Reusable elements in place.
- Design based on topics described in class.
- Consistent color palette.
- File organization using external styles (limited internal styles allowed).
- Published on **GitHub Pages**; delivered as a link to the repo and the public website.
- Menu component showing all sections of the final project; every section has at least a projected
  look-and-feel.

### Beta-version (2nd graded delivery)

Backend working "perfectly fine": third-party APIs, Atlas MongoDB connection and/or ad-hoc Express
logic. Must include:

- Express server installation.
- Reactive elements in the front-end (animations on hover, transitions or UI events).
- Pristine design using Bootstrap and other standard frameworks.
- Some logic to process input errors.
- Everything from the prototype.
- Publicly accessible on a free host (Render, Firebase, etc.).
- Most core functionality working.
- **All backend code properly documented.**

### Final project

Completed solution as close to the original proposal as possible; professional-level website with
impeccable design, functionality and UX. Technically assessed:

- Use of the full MERN stack.
- Proper error handling.
- Correct use of the full React framework.
- Security for transactions and restricted access to certain elements.
- Proper handling and storing of data across sessions.
- Use of at least one third-party API.
- A properly designed RESTful API.

Expected in the site:

- Creation of an account and the capability of modifying it later.
- Consulting some information from a third-party service.
- Adding, consulting, editing and removing information saved across sessions, other than the
  account itself.

Also required:

- Complete documentation: in-code, plus a small compilation of **design documents (sketches,
  diagrams, workflow, etc.)**.
- A **final conclusions document**: challenges, solutions, why things changed, a reflection on the
  solution and its real-life use, and **a personal section by every team member** on how they
  participated.
- Public access.
- **Presented in front of the class and peer graded.**

### References and resources

- [17 goals](https://sdgs.un.org/goals)
- [2030 agenda for sustainable development](https://sdgs.un.org/2030agenda)
- [Key topics](https://sdgs.un.org/topics)
- [Current actions](https://sdgs.un.org/partnerships)
- Data: [UN Statistics Division SDG API](https://unstats.un.org/SDGAPI/swagger/#/),
  [SDG Indicators](https://unstats.un.org/sdgs)
- Other: [World Economic Forum](https://www.weforum.org/)

---

## 3. Compliance check (2026-12-03)

The live to-do list is `docs/CHECKLIST.md`.

Legend: ✅ met · ⚠️ partly met or needs proof · ❌ missing.

### Final project, technical

| Requirement | Status | Evidence |
|---|---|---|
| Full MERN stack | ✅ | MongoDB/Mongoose `models/`, Express `server.js`, React 19 `client/src`, Node |
| Proper error handling | ✅ | Error middleware `server.js:35`, JSON `{ error }` on every route, `w-error` alerts in forms |
| Full React framework | ✅ | Function components, hooks, React Router 7 (`client/src/App.jsx`) |
| Security and restricted access | ✅ | bcrypt hashes, JWT 7 days (`middleware/auth.js`), scans filtered by owner, `Private` routes |
| Data across sessions | ✅ | Users and scans in MongoDB Atlas, token in `localStorage` |
| At least one third-party API | ✅ | Google Gemini (`services/gemini-service.js`), SEMADET GeoServer (`services/points-service.js`) |
| RESTful API | ✅ | Resources `/api/auth`, `/api/users/me`, `/api/scans[/:id]`, `/api/points`; proper verbs and codes |
| Account create and modify | ✅ | `POST /api/auth/register`, `PATCH /api/users/me`, Profile form |
| Consult a third-party service | ✅ | Scan calls Gemini; Result shows nearest SEMADET point |
| CRUD on non-account data | ✅ | Scans: create (POST), read (GET), edit category (PATCH), delete one / all (DELETE) |
| Public access | ✅ | https://wasted-webdev-project.onrender.com answered 200 on 2026-12-03 |
| Build | ✅ | `npm run build` passes (Vite 8, 240 ms) |
| In-code documentation | ✅ | Every route and service has comments; README documents the API |

### Earlier deliveries still apply ("on top of previous requirements")

| Requirement | Status | Note |
|---|---|---|
| Responsive HTML5, wide and mobile | ✅ | Bootstrap grid + `wasted.css` |
| Bootstrap grid | ✅ | `bootstrap-grid.min.css` 5.3.8 in `client/index.html` |
| Reactive elements (hover, transitions) | ✅ | ~87 transition/animation/hover rules in `wasted.css` |
| Input error logic | ✅ | Server validation + error messages in Register, Login, Profile |
| Consistent palette | ✅ | `design-system/DESIGN_SYSTEM.md` |
| Menu with all sections | ✅ | `AppLayout.jsx` nav: Profile, History, Scan |

### Documents and process

| Requirement | Status | Note |
|---|---|---|
| Unique GitHub repo | ✅ | `zantiagoup/Wasted` |
| Proposal (≥3 pages) | ✅ | `entregables/wasted_FixedProposal.pdf` |
| **Team dev log, by day** | ✅ | `docs/DEV_LOG.md` |
| **Personal logs for beta and final** | ❌ | Only Entrega 1 versions exist |
| **Design documents compilation** | ✅ | `docs/design-documents.html`: wireframes, workflow, architecture, sequence, data model |
| **Final conclusions document** | ⚠️ | `docs/CONCLUSIONS.md`: sections 1–4 done; each member's personal section still to write |
| Presentation | ⚠️ | Not in the repo (may live elsewhere) |
| Peer critique of others | ⚠️ | Outside the repo; can't verify |
| Everyone works | ⚠️ | Git authors: zantiagoup 12, AndresGG 12, Pedro 0 commits. Pedro's work must show in his personal section |

### README inaccuracies found

- Says the desktop notice lives in `client/src/components/ViewportTip.jsx` and in Register: that
  file does not exist; the notice was lost in the MERN migration.
- Says the beta's static version is kept under git tag `pre-mern`: no such tag exists locally or on
  GitHub.
- Live points: README already warns SEMADET may not answer from Render (US), so on the public site
  the drop-off point can be empty. Risky during a live demo.
