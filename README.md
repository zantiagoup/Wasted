# Wasted

Photograph what you are about to throw away. Wasted identifies the material, tells you which
category it belongs to in your locality, how to prepare it, and where the nearest authorised
drop-off point is.

Final project for **Web Development**, Universidad Panamericana Guadalajara.
Andres Garcia Gonzalez · Zantiago Vargas Beltran · Pedro Chucuan Gerardo.

Addresses **SDG 12** (Responsible Consumption and Production) and, in part, **SDG 11**
(Sustainable Cities and Communities).

## Final delivery — MERN

Live site: **https://wasted-webdev-project.onrender.com** (Express on Render's free plan). The
written proposal, with the professor's observations and the privacy decisions, is
`entregables/wasted_FixedProposal.pdf`.

### Screens

Every screen is a React page in `client/src/pages/`, and React Router decides which one to show.

| Route | Page | What it is |
|---|---|---|
| `/` | `Landing.jsx` | A product page for computers: hero, two feature tiles, the authorised drop-off points, the way in and a footer. |
| `/register` | `Register.jsx` | Creates the account: name, email, password and city. Nothing works without a city: every rule and every drop-off point depends on it. Also carries the desktop notice below. |
| `/login` | `Login.jsx` | Email and password. |
| `/scan` | `Scan.jsx` | The app itself. Viewfinder plus two alternate entrances for when there is no photo. The round button in the bar is the shutter here. |
| `/result/:id` | `Result.jsx` | Material, category, confidence, preparation, the closest drop-off point and the route to it. "No" lets the user correct the category. |
| `/history` | `History.jsx` | Every classified item as a card, plus the streak. Each card opens its result or deletes it. |
| `/profile` | `Profile.jsx` | Scan count, kg of CO₂ avoided, a badge every 10 scans, the account form (name, email, city, password), log out, delete the history and delete the account. |

Scan, Result, History and Profile need a logged-in user; without one, the app sends you to `/login`.

### Navigation

Three modules, and deliberately no more. A pill on the left holds the two secondary ones —
Profile then History, in that order so History sits closer to the thumb — and Scan is the round
button on the right, because it is the only thing the app really does. On the Scan screen that
same button becomes the shutter, so taking a photo costs one tap from anywhere in the app.

Search is not a module: when there is no photo, the text entry inside Scan leads to the same
Result screen. Neither is the drop-off point: it lives inside Result, where a category already
exists to match against.

### How it is built

A **MERN** app: **M**ongoDB, **E**xpress, **R**eact and **N**ode.

```
server.js            Express: API, error handling, serves the built React app
models/              Mongoose schemas: User, Scan
middleware/auth.js   requireAuth: checks the login token
routes/              one file per resource: auth, users, scans, points
services/            code that talks to outside APIs: Gemini and SEMADET
client/              the React app (Vite)
  index.html         fonts, Bootstrap grid and the icon sprite
  src/api.js         every fetch to our server goes through here
  src/components/    AppLayout (top bar + navigation), Icon, ViewportTip
  src/pages/         one file per screen
  src/wasted.css     our design system, unchanged from the beta
```

- **MongoDB Atlas** keeps the users and their scans, with **Mongoose** schemas that validate every field.
- **Security**: passwords are saved as **bcrypt** hashes, never as text. Logging in returns a **JWT**
  that lasts 7 days; the browser keeps it in `localStorage` and sends it as `Authorization: Bearer`.
  Every scan route checks the token and only touches the scans of that user, so nobody can read or
  delete someone else's history. Changing the password asks for the current one.
- **Error handling**: every route answers with a status code and a JSON `{ error }` the screen can
  show. One error middleware in `server.js` turns invalid data into 400, unknown ids into 404, a
  repeated email into 409 and anything unexpected into 500, so the server never crashes.
- **React** with function components and hooks (`useState`, `useEffect`, `useRef`), React Router,
  and **Vite** to build it. No build step is needed for the server.
- **Bootstrap 5.3.8 grid only**, **Satoshi** from Fontshare and **Lucide** icons in one `<symbol>`
  sprite in `client/index.html`.
- Colour comes only from `design-system/DESIGN_SYSTEM.md`: six tones on one
  green axis, and each surface always takes the same text colour (see the pairings table there).

### Three rules the layout follows

**Nothing is outlined.** Groups are drawn with a contrasting surface instead of a border, and
every pairing passes WCAG AA: mist with forest text (13.49), forest with lime (13.07), lime with
forest for small accents (13.07), and moss with white (5.24), which is reserved for notices. Lime is
never a large background: it tires the eye.

**Notices look like notices.** Anything that is a caveat rather than content sits on moss with
an info icon, so a disclaimer can never be mistaken for an answer.

**Tiles in a row end at the same line.** Each column is a flex stack; the tile marked `w-grow`
absorbs the leftover height, and `w-tile__foot` pins the action row to the bottom, so buttons
across a row line up instead of floating wherever their text ends.

### The primary button

The round scan button is shaded like a sphere rather than filled flat: a radial gradient with
its focal point up and to the left, an inset highlight at the top with an inset shade at the
bottom for the bevel, a cast shadow underneath, and a `::after` layer carrying the specular
highlight. Pressing it drops the cast shadow and deepens the inner shade. All four greens come
from the palette.

On Scan the sphere is the shutter rather than a link elsewhere, so it grows by a quarter and
flips: light greens with a forest icon instead of dark greens with a lime one. Forest on lime
is 13.07, AAA. The scale lives in a `--fab-scale` variable so hover and
press compose with it instead of overwriting the transform, and a small left margin buys back
the width the scale eats out of the gap next to the pill.

### The desktop notice

Set up shows a dialog when it is opened on a computer, explaining how to switch the browser into
device emulation so the reviewer sees the phone layout the app ships with. It is informational
only: `client/src/components/ViewportTip.jsx` touches nothing else.

It uses a native `<dialog>`, so the focus trap, the Esc key and the inert background come from
the browser. The trigger is `(hover: hover) and (pointer: fine)`, which asks whether the machine
has a mouse rather than how wide the window is: a laptop with the window at 900px is still a
computer. Device emulation reports a coarse pointer and no hover, so entering it closes the
dialog on its own, which doubles as confirmation that it worked.

### Scanning with Gemini

Scan has three ways in, and all three end in `POST /api/scans`, which saves the answer:

- **Camera.** `client/src/pages/Scan.jsx` opens the back camera with `getUserMedia` and shows it in the
  viewfinder. The round button copies the current frame to a canvas, shrinks it to 1024px and
  sends it as a JPEG. Browsers only allow the camera on `https` or `localhost`; anywhere else the
  viewfinder says so and the round button opens the gallery picker instead.
- **Gallery.** A file input; on a phone it also offers to take a photo.
- **Type it.** The text in the dialog.

The server asks Gemini for a fixed JSON shape (name, category, confidence, description, steps),
and `client/src/pages/Result.jsx` fills the Result screen with it. Below 70% confidence the screen still
says what we think it is, with a warning.

The free models are tried in order: `gemini-3.8-flash`, `gemini-3.6-flash`,
`gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`. If one is busy, out of quota, or takes more than
15 seconds, the next one answers. A wrong key or a bad request stops right away.

### History, streak and corrections

Every answer is saved in MongoDB as a `Scan` that belongs to the logged-in user, and Result opens
one of them by its id (`/result/6650…`). History draws the list and counts the streak: days in a
row with at least one scan. Profile counts the scans, the kg of CO₂ avoided and the badges. If the
answer is wrong, "No" on Result shows the eight categories; the choice is saved with
`PATCH /api/scans/:id` and the closest point is looked up again. Because it lives in the database,
the history follows the account to any device. The photo is never stored.

### Where to take it

When the server starts, `services/points-service.js` downloads SEMADET's register of authorised
collection and recycling sites from the Jalisco map server (524 points, one GeoJSON request).
The user's location does not affect this download: it happens once, from our server, before
anyone opens the app. What matters is where the server runs. From Mexico the Jalisco server
answers in under a second, but it may not answer requests from abroad, and Render's free servers
are in the US. If the download fails, `/api/points` has no points to search and Result says there
is no drop-off point for that item; the rest of the app keeps working. Running the server locally
(`npm start`) shows the points.
Result asks the browser for the user's location and calls `GET /api/points?category=&lat=&lng=`,
which returns the closest point whose list of accepted waste mentions that category. The screen
shows its name, address and distance, and the Google Maps and Waze buttons open the route to it.
No API key is needed for any of this. The register has no company names, so a point shows its
activity and municipality (for example "Acopio · Guadalajara").

### APIs

Our REST API, served by Express. Routes marked 🔒 need `Authorization: Bearer <token>`.

| Method and route | Receives | Returns |
|---|---|---|
| `POST /api/auth/register` | `{ name, email, password, city }` | `201 { token, user }` |
| `POST /api/auth/login` | `{ email, password }` | `{ token, user }` |
| 🔒 `GET /api/users/me` | | the user |
| 🔒 `PATCH /api/users/me` | `{ name, email, city, password, currentPassword }` | the updated user |
| 🔒 `DELETE /api/users/me` | | `204`, deletes the account and its scans |
| 🔒 `POST /api/scans` | `{ image }` (base64 JPEG) or `{ text }` | `201` the saved scan |
| 🔒 `GET /api/scans` | | the user's scans, newest first |
| 🔒 `GET /api/scans/:id` | | one scan |
| 🔒 `PATCH /api/scans/:id` | `{ category }` | the corrected scan |
| 🔒 `DELETE /api/scans/:id` | | `204` |
| 🔒 `DELETE /api/scans` | | `204`, wipes the history |
| `GET /api/points` | `category`, `lat`, `lng` in the query string | `{ name, address, distance, lat, lng }` of the closest point |

Errors always come back as `{ "error": "message" }` with 400, 401, 404, 409, 502 or 500.

External APIs the project connects to:

| API | Used for | Key |
|---|---|---|
| [Google Gemini API](https://ai.google.dev/gemini-api/docs) through the `@google/genai` SDK | Identifying the item from the photo or the text | `GEMINI_API_KEY`, free tier from Google AI Studio |
| [SEMADET Jalisco GeoServer](https://mapa.jalisco.gob.mx) (WFS, layers `vjal:C601` to `vjal:C605`) | The 524 authorised collection and recycling sites, as GeoJSON | None |
| Google Maps and Waze route links | Opening the route to the drop-off point | None |

Browser APIs: `getUserMedia` for the camera and `Geolocation` for the user's position.

### What is not wired up yet

The category illustrations are flat placeholders that will be replaced by 3D renders exported as
static images. The beta's static HTML version is kept in git under the tag `pre-mern`.

### Running it locally

Requires Node.js 22.9 or later, a MongoDB database (a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster works) and a free Gemini key from
[Google AI Studio](https://aistudio.google.com/apikey).

```bash
npm install
cp .env.example .env   # then fill in MONGODB_URI, JWT_SECRET and GEMINI_API_KEY
npm run build          # builds the React app into client/dist
npm start              # then open http://localhost:3000
```

While changing the React code, run `npm start` in one terminal and `npm run dev` in another, and open
http://localhost:5173: Vite reloads the page on every save and sends `/api` to Express.

`GEMINI_API_KEY` is required to scan: without it, `POST /api/scans` answers 503 and the rest of the app
keeps working.

### Deploying on Render

A free **Web Service** connected to this repository, branch `main`, with the Root Directory left
empty, Build Command `npm install && npm run build` and Start Command `npm start`. Environment
variables: `MONGODB_URI`, `JWT_SECRET` and `GEMINI_API_KEY`; Render sets `PORT` itself. In MongoDB
Atlas, Network Access must allow `0.0.0.0/0`, because Render's free servers do not have a fixed IP.
On the free plan the service sleeps after 15 minutes without visits, so the first request after
that takes about a minute.

### AI usage

Logged prompt by prompt in `PROMPT_LOG.md` (first delivery) and `PROMPT_LOG_SECOND_DELIVERY.md`
(second delivery).
