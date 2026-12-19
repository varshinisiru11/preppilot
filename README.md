live demo link:
Live demo: https://preppilot-orpin.vercel.app

# PrepPilot

**Practise interview questions, get instant feedback, level up, and track your progress.**

PrepPilot is a full-stack MERN app for interview preparation. You answer real interview questions in
your own words, see which key ideas you covered, compare with a model answer, and earn XP as you
move through a learning path of topics.

## Screenshots

_Screenshots show the interface with sample data._

| Login | Dashboard |
| --- | --- |
| ![Login](docs/login.png) | ![Dashboard](docs/dashboard.png) |

| Journey: level and badges | Journey: learning path |
| --- | --- |
| ![Journey](docs/journey.png) | ![Learning path](docs/journey-path.png) |

| Practice | Feedback and XP |
| --- | --- |
| ![Practice](docs/practice.png) | ![Practice feedback](docs/practice-result.png) |

| Companies |
| --- |
| ![Companies](docs/companies.png) |

## Features

- **Question bank:** 213 questions in 16 topics (JavaScript, React, Node.js, Databases, SQL, HTML & CSS,
  Data Structures, Coding Problems, System Design, Java, Python, OOP, Operating Systems, Computer
  Networks, Cloud & DevOps, Behavioral). Each has a model answer and tips.
- **Companies:** 62 company profiles with typical interview rounds, tested topics and preparation tips.
  Practise, run a mock interview or browse questions for a company in one click.
- **Practice mode:** write an answer, get a score from the key ideas you covered, see what you missed,
  and rate yourself. The next question favours ones you have not seen or scored low on.
- **Mock interviews:** a timed set (3 to 15 questions, 1 to 5 minutes each) with an overall score and a
  full review at the end.
- **Levels and journey:** XP for every answer (mock answers earn 1.5x), nine titles from Rookie to Legend,
  a learning path where each topic has three stages (Takeoff, Cruise, Summit) and unlocks as you level
  up, and nine badges.
- **Library:** search and filter every question, read model answers, and bookmark favourites.
- **Dashboard:** questions practised, average score, day streak, mastery per topic, 14-day activity,
  weakest questions and recent mock interviews.
- **Accounts:** register and log in (JWT, bcrypt), "Remember me" (30-day session) and a remembered
  email. The app never stores your password. Light and dark theme.

## Technologies

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, React Router, React Hook Form with Zod,
  Recharts, Axios
- **Backend:** Node.js, Express, Mongoose, express-validator, JWT, bcryptjs, helmet, rate limiting
- **Database:** MongoDB (local or Atlas)
- **Testing:** Jest and Supertest (in-memory MongoDB for the auth tests)

## Architecture

```
React (Vite)  ->  Axios  ->  Express API (routes -> controllers -> utils)  ->  MongoDB (Mongoose)
```

Routes validate input, controllers hold the logic, and one error handler returns a consistent JSON
shape. Level, stage and badge rules are pure functions in `server/src/utils/levels.js`, so they are
unit-tested without a database. XP is derived from stored attempts instead of being saved, so no data
migration is needed.

```
server/src
  data/                    question bank (questions*.js, combined by index.js) and companies.js
  models/                  User, Question, Company, Attempt, MockSession, Bookmark
  controllers/ routes/     auth, questions, companies, attempts, mock, stats, progress
  utils/                   scoring.js (keyword scoring), levels.js (XP, levels, badges), streak.js
client/src
  pages/                   Dashboard, Journey, Companies, CompanyDetail, Practice, MockSetup,
                           MockSession, Library, Settings, Login, Register
  components/              layout, level (XP bar and chip), practice, ui, illustrations
  context/ api/            auth state and the Axios client (token and saved-email storage)
```

## Setup and run

You need Node.js 18 or newer and MongoDB (installed locally, or a free MongoDB Atlas database).

**1. Install (one time).** From the project folder:

```
npm run install:all
```

**2. Configure.** Create both `.env` files (this generates a random `JWT_SECRET` and never overwrites
an existing file):

```
npm run setup
```

Then, only if you use MongoDB Atlas, open `server/.env` and set `MONGO_URI` to your connection string.
The default is a local MongoDB:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/preppilot
JWT_SECRET=generated for you
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**3. Terminal 1: start the API.** The first start loads the questions and companies automatically.

```
cd server
npm run dev
```

**4. Terminal 2: start the web app.**

```
cd client
npm run dev
```

**5. Open** http://localhost:5173 and create an account. Start the API first, because the web app needs it.

Troubleshooting: if the API exits on start, check `MONGO_URI` and `JWT_SECRET`. If login shows a network
error, the API is not running or `CLIENT_URL` does not match the address in your browser. Run
`npm run seed` from the project folder to reload the question bank.

## How the score works

Each question lists the key ideas a good answer contains (for closures: "function", "lexical scope",
"variable", "remember"). The server checks which ideas appear in your answer, allowing plurals and
alternative wording, and the score is the share covered. It is a study aid, not an AI grader. See
`server/src/utils/scoring.js`.

## How levels work

- **XP per answer:** `10 + 0.4 x score`, multiplied by 1.5 for mock answers.
- **Level n starts at** `50 x n x (n - 1)` XP: level 2 at 100, level 3 at 300, level 4 at 600.
- **Topic stages:** Takeoff after 3 answers; Cruise at half the topic covered with 50%+ average; Summit at
  80% covered with 70%+ average.
- **Unlocking:** topics unlock two per level. Locked topics are marked on the Journey page; practice is
  never blocked.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| POST | /api/auth/register, /api/auth/login | Create account, log in (optional `remember`) |
| GET, PATCH | /api/auth/me | Current user, update profile |
| GET | /api/questions, /api/questions/meta, /api/questions/next | Browse, topics, next practice question |
| POST | /api/questions/:id/bookmark | Save or unsave a question |
| POST | /api/attempts | Submit a practice answer; returns feedback and XP earned |
| PATCH | /api/attempts/:id/rating | Self-rate an attempt |
| POST, GET | /api/mock, /api/mock/:id | Start, list, resume or review a mock interview |
| POST | /api/mock/:id/answer, /api/mock/:id/finish | Save an answer, finish and score |
| GET | /api/companies, /api/companies/:slug | Company list and profile |
| GET | /api/stats | Dashboard data |
| GET | /api/progress | XP, level, learning path and badges |

The questions, practice and mock endpoints also accept `company=<slug>` to limit questions to that
company's topics.

## Tests

```
cd server
npm test
```

`scoring.test.js`, `levels.test.js` and `companies.test.js` need no database. The auth and health tests
use an in-memory MongoDB.

## Adding questions

Add a row in one of the `server/src/data/questions*.js` files (a new file must also be added to
`data/index.js`) with a unique `slug`, then restart the server or run `npm run seed`. Write 4 to 9
`keywords`; use `a|b` for alternative wordings of the same idea.

## Known limitations

- Scoring is keyword coverage, so a strong answer in very different words can score lower.
- XP, level and badges are recalculated from all of a user's attempts on each request. This is fine for
  one person's history but would need a stored counter at large scale.
- Sessions use one JWT kept in browser storage, with no refresh token or server-side logout.
- Client-side and end-to-end tests are not included yet.
- Company data describes common patterns in general terms. Hiring processes change, so check each
  company's careers page.

## AI development experience (Code0)

Write this section yourself, honestly, from what you actually did in the Code0 VS Code extension. For each
of 3 to 5 tasks, give:

1. **Task:** what you asked Code0 to do.
2. **How it helped:** what it produced or explained.
3. **What I verified myself:** how you checked it (ran the tests, read the code, tried it in the browser,
   fixed a mistake).
4. **Outcome:** what ended up in the project.
