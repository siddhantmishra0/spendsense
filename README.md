# SpendSense 💸🤖

SpendSense is an **AI-powered Personal Finance Platform** built with the MERN stack (MongoDB, Express, React, Node.js).

It combines everyday expense tracking, budgets, savings goals, and reporting with Groq-powered AI insights, OCR receipt scanning, voice entry, CSV bulk imports, gamification, net worth tracking, expense splitting, and Progressive Web App (PWA) support.

---

## ✨ Key Features

### 🤖 AI & Data Intelligence
- **SpendSense AI Assistant**: A floating, context-aware chatbot powered by the Groq SDK (`openai/gpt-oss-120b`) that answers personal finance questions using your recent expenses and currency preference.
- **On-Demand AI Categorization**: Click to automatically classify an expense description into one of the app's categories (`Food`, `Transport`, `Bills`, `Shopping`, `Entertainment`, `Health`, `Education`, `Other`) via Groq.
- **Financial Health Score**: Calculates a 0–100 score based on monthly budget utilization, total tracked expenses, and categorized budgets (recalculated daily and cached on the user profile).
- **AI Savings Insights**: Analyzes your last 3 months of expenses to generate 3 actionable savings recommendations with estimated savings potential.

### 💰 Core Finance, Budgeting & Reporting
- **Budget Management**: Set `Overall` and per-category budgets (`Food`, `Transport`, `Bills`, `Shopping`, `Entertainment`, `Health`, `Education`, `Other`) with automatic budget limit validation when adding expenses.
- **Savings Goals**: Create, track progress toward, update, and delete personal savings goals with target amounts and deadlines.
- **Reports & Analytics**: Visualize spending with interactive Pie, Line, and Bar charts (`Chart.js`) and export filtered expense data to CSV.
- **Subscriptions Manager**: Track recurring payments (`Weekly`, `Monthly`, `Yearly`), toggle active/inactive status, and monitor upcoming payment dates.

### 🧾 Advanced Entry & Automation
- **AI Receipt Scanner (OCR)**: Upload a receipt image to extract raw text client-side with `Tesseract.js`, then parse Merchant Name, Total Amount, and Date on the backend with Groq to prefill the expense form.
- **Voice Entry**: Dictate expenses (e.g., *"25 dollars for lunch"*) using the browser's Web Speech API (`SpeechRecognition`).
- **CSV Bank Imports**: Bulk import transactions with `PapaParse` (maps `Description`/`Name`, `Amount`/`Cost`, `Date`, and `Category`, defaulting missing categories to `Other`).

### 🚀 Wealth, Rewards & Preferences
- **Net Worth Tracker**: Log snapshots of Assets (`Cash`, `Investments`, `Real Estate`, `Other`) and Liabilities (`Credit Card`, `Loan`, `Mortgage`, `Other`) to track net worth over time.
- **Gamification Engine**: Earn XP (+10 XP per expense, +50 XP per CSV bulk import), level up every 100 XP, maintain daily tracking streaks, and unlock badges (`First Step`, `Consistent Tracker`, `Budget Master`).
- **Multi-Currency Display**: Switch between `INR`, `USD`, `EUR`, `GBP`, `AED`, and `SGD` (persisted in user preferences and client storage; converts from the INR base using static conversion rates).

### 🤝 Social & PWA Experience
- **Expense Splitting**: Create shared bills with other registered users, track who paid and who owes what, and mark shares as settled with one click.
- **Progressive Web App (PWA)**: Installable via `vite-plugin-pwa` with automatic service worker updates.
- **Dark Mode**: Persistent light/dark theme toggle stored in `Zustand`.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: React 19 + Vite 6 + React Router 7
- **State Management**: `Zustand` 5 (persisted theme & currency) + `@tanstack/react-query` 5 (server state)
- **Styling**: Tailwind CSS 3 (`postcss` + `autoprefixer`) & Lucide Icons
- **Data Visualization**: Chart.js 4 & `react-chartjs-2`
- **Parsing & OCR**: `tesseract.js` (client-side OCR), `papaparse` (CSV import), `react-markdown` + `remark-gfm` (AI chat rendering)
- **HTTP & Notifications**: Axios & `react-hot-toast`
- **Testing**: Vitest 4, React Testing Library, jsdom
- **PWA**: `vite-plugin-pwa`

### Backend
- **Framework**: Node.js (`>=20.19.0`) + Express 5
- **Database**: MongoDB + Mongoose 8
- **AI Integration**: Groq SDK (`openai/gpt-oss-120b` model)
- **Authentication**: JWT (`jsonwebtoken`, HttpOnly access & refresh cookies), `cookie-parser`, & `bcrypt`
- **Testing**: Vitest 4, Supertest, `mongodb-memory-server`

### CI/CD
- **GitHub Actions** (`.github/workflows/test.yml`): Automated frontend and backend test runs on pushes and pull requests to `main` using Node.js 22.x.

---

## 📂 Project Structure

```text
spendsense/
├── .github/workflows/test.yml   # Dual CI pipeline (backend & frontend tests)
├── BackEnd/
│   ├── index.js                 # Entry point: loads env, connects DB, starts server
│   ├── vitest.config.js         # Backend Vitest config (sets test env vars)
│   ├── src/
│   │   ├── app.js               # Express app, CORS, middleware, route mounts
│   │   ├── db/index.js          # MongoDB connection helper
│   │   ├── controllers/         # Request handlers (auth, expense, budget, ai, etc.)
│   │   ├── middlewares/         # JWT verification middleware
│   │   ├── models/              # Mongoose schemas (User, Expense, Budget, Goal, Subscription, NetWorth, Settlement)
│   │   ├── routes/              # Modular Express routers
│   │   ├── services/            # Groq AI & gamification services
│   │   └── utils/               # ApiError, ApiResponse, asyncHandler helpers
│   └── tests/                   # Vitest + Supertest integration tests with in-memory MongoDB
└── FrontEnd/
    ├── vite.config.js           # Vite, PWA manifest, and Vitest config
    ├── public/                  # Static & PWA icon assets
    └── src/
        ├── App.jsx              # Client routes and theme initialization
        ├── components/          # Feature views (Dashboard, Budget, Expenses, Report, Insights, Goals, Subscriptions, Rewards, NetWorth, ExpenseSplitter, AIAssistant)
        ├── hooks/               # Custom hooks (useCurrencyFormatter)
        └── store/               # Zustand app store (theme & currency)
```

---

## 🔌 API Routes

| Base Path | Auth (`verifyJWT`) | Purpose |
| :--- | :--- | :--- |
| `/` | Mixed (`/logout`, `GET /login`) | Auth: register, login, logout, refresh token, current user |
| `/home/budget` | Yes | CRUD for category & overall budgets |
| `/home/expense` | Mixed (`GET`, `DELETE`) | Fetch, add, bulk import, and delete expenses |
| `/home/goals` | Yes | CRUD for savings goals |
| `/api/v1/user` | Yes | Get/update user preferences (currency) |
| `/api/v1/subscriptions` | Yes | CRUD and active toggle for recurring subscriptions |
| `/api/v1/ai` | No | Insights, chat assistant, auto-categorize, receipt parsing |
| `/api/v1/health` | No | Get/recalculate financial health score |
| `/api/v1/gamification` | No | Fetch XP, level, streak, and badges |
| `/api/v1/networth` | No | Get net worth history and log snapshots |
| `/api/v1/settlements` | No | Shared expenses, settle up, and user lookup |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (`>=20.19.0`) & npm (`>=9.0.0`)
- MongoDB instance (local or Atlas)
- **Groq API Key** (required for AI Assistant, insights, categorization, and receipt parsing)

### Backend Setup
```bash
cd BackEnd
npm install
```
Create a `BackEnd/.env` file (you can start from `BackEnd/.env.sample` and add `GROQ_API_KEY`):
```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
DB_NAME=your_database_name
CORS_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_EXPIRY=10d
GROQ_API_KEY=your_groq_api_key_here
```
> **Note:** Do not include a trailing slash or database name on `MONGODB_URL`, since `BackEnd/src/db/index.js` connects to `${MONGODB_URL}/${DB_NAME}`.

Run the development server:
```bash
npm run dev
```
Start in production mode:
```bash
npm start
```

### Frontend Setup
```bash
cd FrontEnd
npm install
```
Create a `FrontEnd/.env` file (see `FrontEnd/.env.sample`):
```env
VITE_API_BASE_URL=http://localhost:3000
```
Run the development server:
```bash
npm run dev
```
Other useful scripts:
```bash
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Testing
Both backend and frontend use **Vitest**.
- **Backend**: `cd BackEnd && npm test`
- **Frontend**: `cd FrontEnd && npm test`

---

*SpendSense – Because your financial data deserves next-generation intelligence.*
[![Architecture diagram of siddhantmishra0/spendsense](https://gitdiagram.com/siddhantmishra0/spendsense/diagram.png)](https://gitdiagram.com/siddhantmishra0/spendsense?utm_source=readme&utm_medium=picture)
