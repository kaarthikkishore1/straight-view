# 🏎️ ApexGrid - Futuristic Racing Hub

A high-performance, modern, futuristic racing-inspired website built with React, Vite, Tailwind CSS, and Framer Motion. Features Appwrite authentication, stunning animations, and a dark racing theme.

![ApexGrid](https://img.shields.io/badge/ApexGrid-Racing%20Hub-ff1a1a?style=for-the-badge&logo=react)

## ✨ Features

### 🎨 Design
- Dark futuristic racing theme with neon red accents
- Glassmorphism UI components (navbar, cards, forms)
- Animated background with light streaks and floating particles
- Custom racing car loader animation
- Scroll progress indicator
- High-impact typography (Orbitron, Rajdhani, Inter)
- Animated gradient borders on team cards
- Smooth page transitions

### 📄 Pages
1. **Home** - Hero section, countdown timer, featured drivers, constructors standings, news
2. **Drivers** - Grid with hover tilt effects and animated stat bars
3. **Teams** - Animated gradient border cards with team details
4. **Schedule** - Timeline layout with alternating race cards
5. **Login** - Glassmorphism form with Appwrite auth
6. **Signup** - Account creation with success animation
7. **Dashboard** - Protected route with user stats

### 🔐 Authentication
- Appwrite Email/Password authentication
- Session persistence
- Protected routes (Dashboard)
- Automatic redirect for unauthenticated users

### ⚡ Performance
- React lazy loading for code splitting
- Optimized animations with Framer Motion
- Mobile-first responsive design
- SEO meta tags

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI Framework |
| Vite | Build Tool |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| React Router | Routing |
| Appwrite | Authentication |

## 📁 Project Structure

```
project/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── ProtectedRoute.jsx    # Auth guard component
│   │   ├── layout/
│   │   │   ├── Navbar.jsx            # Glassmorphism sticky navbar
│   │   │   └── Footer.jsx            # Footer with social links
│   │   └── ui/
│   │       ├── AnimatedBackground.jsx # Light streaks + particles
│   │       ├── AnimatedCounter.jsx    # Number counting animation
│   │       ├── Loader.jsx            # Racing car intro loader
│   │       ├── ScrollProgress.jsx    # Scroll progress bar
│   │       └── SectionReveal.jsx     # Scroll-triggered reveal
│   ├── context/
│   │   └── AuthContext.jsx           # Appwrite auth state management
│   ├── data/
│   │   └── racingData.js            # Mock racing data
│   ├── lib/
│   │   └── appwrite.js             # Appwrite client configuration
│   ├── pages/
│   │   ├── Home.jsx                 # Landing page
│   │   ├── Drivers.jsx              # Driver lineup
│   │   ├── Teams.jsx                # Team standings
│   │   ├── Schedule.jsx             # Race calendar
│   │   ├── Login.jsx                # Login form
│   │   ├── Signup.jsx               # Registration form
│   │   └── Dashboard.jsx           # Protected user dashboard
│   ├── App.jsx                      # Root component with routing
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles + design system
├── .env                             # Environment variables
├── .env.example                     # Env template
├── index.html                       # HTML with SEO + fonts
├── vite.config.js                   # Vite + Tailwind config
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- An Appwrite account (for authentication)

### 1. Clone & Install

```bash
cd project
npm install
```

### 2. Setup Appwrite

1. Create a free account at [cloud.appwrite.io](https://cloud.appwrite.io)
2. Create a new project
3. Go to **Auth** > **Settings** and enable **Email/Password** authentication
4. Add your website domain to the allowed platforms:
   - For development: `localhost`
   - For production: Your deployed domain
5. Copy your **Project ID** and **Endpoint**

### 3. Configure Environment Variables

Edit the `.env` file:

```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_actual_project_id
```

### 4. Run Development Server

```bash
npm run dev
```

Your site will be live on your Netlify domain after deployment.

## 🌐 Deployment

### Deploy to Vercel

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - ApexGrid"
   git branch -M main
   git remote add origin https://github.com/yourusername/apexgrid.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click **"New Project"**
   - Import your GitHub repository
   - Vercel auto-detects Vite - no config needed
   - Add environment variables:
     - `VITE_APPWRITE_ENDPOINT` = `https://cloud.appwrite.io/v1`
     - `VITE_APPWRITE_PROJECT_ID` = `your_project_id`
   - Click **"Deploy"**

3. **Update Appwrite**: Add your Vercel domain (e.g., `apexgrid.vercel.app`) to Appwrite's allowed platforms.

### Deploy to Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Option A - Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

3. **Option B - Netlify Dashboard**:
   - Go to [netlify.com](https://netlify.com) and sign in
   - Click **"Add new site"** > **"Import an existing project"**
   - Connect your GitHub repo
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Add environment variables in **Site Settings** > **Build & Deploy** > **Environment**
   - Click **"Deploy site"**

4. **Add `_redirects` file** for SPA routing:
   ```bash
   echo "/*    /index.html   200" > public/_redirects
   ```

5. **Update Appwrite**: Add your Netlify domain to Appwrite's allowed platforms.

### Environment Variables for Deployment

| Variable | Value |
|---|---|
| `VITE_APPWRITE_ENDPOINT` | `https://cloud.appwrite.io/v1` |
| `VITE_APPWRITE_PROJECT_ID` | Your Appwrite Project ID |

## 🔧 Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## 📝 Notes

- This project uses a **unique racing brand** ("ApexGrid") and does **not** replicate any official Formula 1 branding.
- Authentication requires a properly configured Appwrite project with Email/Password auth enabled.
- All racing data is mock data stored in `src/data/racingData.js`.

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.
