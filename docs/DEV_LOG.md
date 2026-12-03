# Wasted · Team development log

Day-by-day progress of the team, with the challenges we hit and how we solved them.
Built from the git history (`git log`), `PROMPT_LOG.md` and `PROMPT_LOG_SECOND_DELIVERY.md`.
Days with no commits are not listed; work done outside git (meetings, research) is noted where
the prompt logs record it.

Team: Andres Garcia Gonzalez · Zantiago Vargas Beltran · Pedro Chucuan Gerardo

| Delivery | Date |
|---|---|
| Proposal | August (fixed version: `entregables/wasted_FixedProposal.pdf`) |
| Prototype | 10 September 2026 |
| Beta | 23 October 2026 |
| Final | 2 – 3 December 2026 |

---

## Before the prototype · proposal rework

**What we did.** Reworked the proposal to answer the four objections the professor raised:
streaks with rewards, the photo → vision model → JSON pipeline, the government catalogue of
collection centres, and keeping the consumption-pattern idea minimal. Researched a real source
for the drop-off points. Pedro led the research and the definition of the idea.

**Challenge.** `datos.jalisco.gob.mx` was down, and a GeoServer layer we assumed held municipal
centres turned out to be private companies.
**Solution.** We verified each layer before accepting it and settled on SEMADET's register of
authorised collection and recycling sites (layers `vjal:C601` to `vjal:C605`).

---

## 9 September 2026 · Structure and brand

**What we did (Zantiago).**
- Split the workspace into `design-system/` (brand) and `entregables/` (what we submit).
- Designed the isotype: the W *is* the bin. Wrote `DESIGN_SYSTEM.md` with the logos and palette.
- Started the AI prompt log.

**Challenge.** The PDF export script produced a stray `wasted.pdf` next to the real deliverable.
**Solution.** Renamed the source to `wasted_FixedProposal.html`, since the script derives the
output name from it.

---

## 10 September 2026 · Prototype (first graded delivery)

**What we did.**
- Zantiago: five screens in static HTML5 with the Bootstrap 5.3.8 grid, one external stylesheet,
  Lucide icon sprite and the navigation (Scan as the main button, History and Profile in a pill).
- Zantiago: redesign with contrasting surfaces instead of borders; spherical scan button.
- Zantiago: text dialog as an alternative to the camera.
- Andres: cleaned the AI log, centralised the prototype styles, organised the personal dev logs.
- All three: personal dev logs for the first delivery (`dev-logs/`).

**Challenges and solutions.**
| Problem | Solution |
|---|---|
| "Search" and "Where to throw it" as separate modules made the app feel scattered. | Cut to three modules: search became the text entrance inside Scan; the map lives in Result. |
| On a phone the viewfinder pushed the buttons behind the floating bar. | Viewfinder ratio from 3/4 to 5/6 on mobile. |
| The desktop notice never appeared on a laptop with a narrow window. | Detect a mouse with `(hover: hover) and (pointer: fine)` instead of the window width. |
| A notice text was pine on moss (2.93), below WCAG AA. | Fixed the selector so notices keep white text (5.24). |
| Scaling the scan button up ate the gap next to the pill. | Scale in a `--fab-scale` variable and give back the space with a margin. |
| The text dialog grew past the screen and hid Submit. | `max-height` with internal scroll; icon beside the title. |

---

## 8 – 22 October 2026 · Gemini proof of concept

**What we did (Andres and Pedro).** Proof of concept connecting the app to the Gemini API and
choosing which free models to use (recorded in `PROMPT_LOG_SECOND_DELIVERY.md`).

**Challenge.** Free models get busy or run out of quota.
**Solution.** A list of free models tried in order; if one fails, the next one answers.

---

## 22 October 2026 · Backend and camera

**What we did (Andres).**
- Express backend with the Gemini model router.
- Scan uses the live camera (`getUserMedia`, back camera), the gallery or the typed description.

**Challenge.** Photos from the phone camera are large.
**Solution.** Shrink the frame on a canvas to 1024 px and send it as JPEG.

---

## 23 October 2026 · Beta (second graded delivery)

**What we did.**
- Andres: deploy on Render; `npm start` works without a `.env` file.
- Andres: scans saved so History, the streak and Profile use real data; warning below 70%
  confidence; closest SEMADET point with Google Maps and Waze routes; the user can correct the
  category.
- Zantiago: the professor's feedback on the prototype, motion with spring curves, CO₂ avoided and
  badges in Profile.
- Andres: README with the APIs, routes and Render setup.

**Challenges and solutions.**
| Problem | Solution |
|---|---|
| Render needs the app to start without a local `.env`. | `node --env-file-if-exists=.env`. |
| The Jalisco map server may not answer from Render's US servers. | The app keeps working without points and says so; documented in the README. |
| The AI can be wrong. | "No" on Result lets the user pick the right category. |
| Gemini's text could inject HTML. | Everything goes in through `textContent`, never `innerHTML`. |

---

## 2 December 2026 · Migration to MERN

**What we did (Andres).** Moved the static beta to the full MERN stack:
- MongoDB with Mongoose models `User` and `Scan`.
- Accounts with bcrypt and JWT; every scan belongs to its user.
- REST API: auth, users, scans, points.
- React 19 + React Router 7 + Vite, one page per screen.

**Challenge.** Scans lived in `localStorage`, so the history did not follow the user to another
device.
**Solution.** Scans are saved in MongoDB under the user's account.

**Lost in the move.** The desktop notice (`viewport-tip.js`) was not ported to React.

---

## 3 December 2026 · Documentation (final delivery)

**What we did (Zantiago).**
- `SPEC.md`: the project spec transcribed and checked point by point against the app.
- `docs/design-documents.html`: workflow, wireframes, screen map, architecture, scan sequence,
  data model, REST API, security, design system and key decisions.
- Comments on the React entry point and screens that had none.
- README corrected where it described things that no longer exist.

**Challenge.** The README still described the desktop notice, a `pre-mern` git tag and an older
list of Gemini models.
**Solution.** Compared every claim with the code and fixed the three.
