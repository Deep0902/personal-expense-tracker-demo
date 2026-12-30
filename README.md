# 💰 Personal Expense Tracker (Demo)

A website for tracking what you earn and spend. This is the **demo version**: it runs entirely in your browser with sample data, so there is no server or database to set up.

### 👉 [Open the live demo](https://deep0902.github.io/personal-expense-tracker-demo/)

## 🔑 Try it out

Click **Click to Proceed** on the first page, then sign in with a sample account:

| Account | Sign in with | Password |
| ------- | --------------- | ----------- |
| User | `tom@email.com` | `tomiscool` |
| Admin | `admin1` | `password1` |

You can also sign up with made-up details.

> [!NOTE]
> Nothing you enter is sent to a server. Your changes last until you refresh the page, then the sample data comes back. Please don't use a real password.

## ✨ What you can do

**As a user**

- See your wallet balance and this month's spending, with a chart by category
- Add, edit and delete transactions
- Search your history, filter it by date and download it as a CSV file
- Change your name, password and avatar, or delete your account
- Reset a forgotten password (the demo shows the one-time code on screen instead of emailing it)

**As an admin**

- Search, edit, block, unblock and delete users

## 🚀 Run it on your computer

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/Deep0902/personal-expense-tracker-demo.git
cd personal-expense-tracker-demo
npm install
npm run dev
```

Then open <http://localhost:5173/personal-expense-tracker-demo/>.

| Command | What it does |
| ----------------- | ------------------------------------------------ |
| `npm run dev` | Starts the app and reloads it as you edit |
| `npm run build` | Checks the types and builds the site into `dist` |
| `npm run preview` | Shows the built site on your computer |
| `npm run lint` | Checks the code style |

## 🌐 How it is deployed

The site is hosted on **GitHub Pages**. Every push to `main` starts the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to the `gh-pages` branch.

The address `/personal-expense-tracker-demo/` is set in `vite.config.ts` and in the page links. If you rename the repository, change it in both places.

## 📁 Where things are

```text
public/images/          Pictures and icons
src/
├── App.tsx             The list of pages
├── components/
│   ├── dummyDatas.ts   The sample users, admins and transactions
│   ├── UserDashboard/  Dashboard, history, profile and transaction forms
│   ├── AdminDashboard/ User management
│   └── ...             Sign in, sign up, landing page, popups and more
├── interfaces/         TypeScript types
└── shared/             Code used by several pages
```

## 🛠️ Built with

React 18, TypeScript, Vite, React Router, Chart.js and Lenis (smooth scrolling).
