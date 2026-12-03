# Wasted · Conclusions

Final document for the Web Development project, Universidad Panamericana Guadalajara.
Team: Andres Garcia Gonzalez · Zantiago Vargas Beltran · Pedro Chucuan Gerardo.
Live site: https://wasted-webdev-project.onrender.com · Repository: https://github.com/zantiagoup/Wasted

> **Draft.** Sections 1 to 4 are written from the git history and the logs. Section 5 must be
> written by each member in their own words; the bullets there are only the facts to start from.

---

## 1. What we built

Wasted lets a person take a photo of what they are about to throw away and tells them what it
is, how to prepare it and the closest authorised drop-off point in Guadalajara or Zapopan. It
addresses SDG 12 (Responsible Consumption and Production, target 12.5) and, in part, SDG 11.

It is a MERN application: React 19 in the browser, Node and Express 5 on Render, MongoDB Atlas
for users and scans, the Google Gemini API to identify the item and SEMADET Jalisco's register
of 524 authorised sites for the drop-off points. See `docs/design-documents.html` for diagrams.

## 2. Challenges and how we solved them

| Challenge | What we did |
|---|---|
| Finding a real, public source of drop-off points. One portal was down and one layer was private companies. | Verified each source and used SEMADET's register, downloaded once when the server starts. |
| The app felt scattered with five modules. | Cut to three: Scan, History, Profile. Search became the text entrance; the map lives in Result. |
| Free AI models get busy or run out of quota. | A list of free Gemini models tried in order, each with a 15 s limit. |
| The AI can be wrong. | Confidence is shown; below 70% we warn, and the user can correct the category. |
| The history lived only in one browser. | Moved to MongoDB under each account, with JWT login, so it follows the user. |
| The Jalisco map server may not answer from Render's US servers. | The app keeps working and says when there is no point; running locally shows them. |
| Privacy: a photo can show much more than the item. | The photo is never stored, only what Gemini said about it. |

## 3. Why things changed from the proposal

- **Three modules instead of five.** Fewer places to look, one tap to scan.
- **Gemini instead of a fixed image-labelling API.** It returns the category, steps and
  confidence in one JSON answer, so the app does not need its own rules per label.
- **Static HTML to MERN.** The final delivery asks for the full MERN stack, accounts and data
  across sessions; the beta's `localStorage` could not give that.
- **No brand rewards yet.** Streaks, badges and CO₂ avoided are in; rewards with partner brands
  need agreements outside the scope of a semester.

## 4. Reflection: how it could be used in real life

- **Citizens:** a quick answer at the moment of throwing something away, with a route to a real
  authorised site.
- **Municipalities:** the corrections users make show which items people find confusing, which
  could guide information campaigns.
- **What it would need:** coverage beyond Guadalajara and Zapopan, a server in Mexico so the
  state map service always answers, a paid AI quota, and agreements with collection centres to
  confirm what each one accepts.

## 5. Personal sections

Each member writes: how they participated (specific features and files), what was hardest, what
they learned, and a reflection on the teammates' work.

### Andres Garcia Gonzalez

Facts to start from (git and logs):
- Gemini proof of concept with Pedro; Express backend and model router (22 Oct).
- Camera scanning, saved scans, confidence warning, SEMADET points with routes, category
  correction, Render deploy, README (23 Oct).
- Migration to MERN: MongoDB, JWT, REST API, React (2 Dec).

_Write here._

### Zantiago Vargas Beltran

Facts to start from (git and logs):
- Project structure, logo, design system and the proposal rework (9 Sep).
- Prototype: five screens, navigation, surfaces without borders, spherical button, text
  dialog (10 Sep).
- Professor's feedback, motion, CO₂ and badges in Profile (23 Oct).
- Spec compliance check and design documents (3 Dec).

_Write here._

### Pedro Chucuan Gerardo

Facts to start from (logs):
- Research and definition of the idea and the problem.
- Chose the Gemini model with Andres; chose the palette with the team.
- No commits under his name in the repository: describe here the work done outside git.

_Write here._
