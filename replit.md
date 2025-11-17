# Hyperfocus Hub - Productivity App

## Overview
Hyperfocus Hub is a React-based productivity application designed specifically for programmers with ADHD. It combines task management, Pomodoro timer, habit tracking, and AI-powered motivational content using Google's Gemini API.

**Last Updated:** November 15, 2025

## Project Architecture

### Tech Stack
- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS (CDN)
- **AI Integration:** Google Gemini API (@google/genai)
- **State Management:** React hooks with localStorage persistence

### Project Structure
```
.
├── components/          # React components
│   ├── DailyMotivation.tsx
│   ├── Gamification.tsx
│   ├── HabitTracker.tsx
│   ├── PomodoroTimer.tsx
│   ├── Settings.tsx
│   ├── TaskInput.tsx
│   ├── TaskItem.tsx
│   └── TaskList.tsx
├── services/           # API services
│   └── geminiService.ts
├── App.tsx            # Main application component
├── constants.tsx      # App constants and configuration
├── types.ts          # TypeScript type definitions
├── index.tsx         # Application entry point
├── index.html        # HTML template
├── vite.config.ts    # Vite configuration
└── package.json      # Dependencies
```

## Features
1. **Task Management** - Create, complete, and delete tasks with priority levels (Low, Medium, High)
2. **Gamification** - Points and leveling system for completed tasks and habits
3. **Pomodoro Timer** - Customizable work/break intervals with configurable sounds
4. **Habit Tracker** - Track daily habits with streak counting
5. **Daily Motivation** - AI-generated motivational quotes and productivity resources
6. **Customizable Themes** - Multiple color themes (Teal, Purple, Blue, etc.)

## Configuration

### Environment Variables
- `GEMINI_API_KEY` - Required for AI-powered motivational content

### Development Server
- **Port:** 5000 (configured for Replit)
- **Host:** 0.0.0.0
- **HMR:** Configured for Replit proxy (clientPort: 443)

### Data Persistence
All user data is stored in browser localStorage:
- Tasks
- Habits
- Settings
- Gamification stats
- Daily statistics

## Recent Changes
- **Nov 15, 2025:** Imported from GitHub and configured for Replit environment
  - Updated Vite config to use port 5000
  - Configured HMR for Replit proxy
  - Set up deployment configuration for autoscale
  - Added GEMINI_API_KEY to environment secrets

## Running the Project

### Development
The project automatically runs via the configured workflow:
```bash
npm run dev
```
Access at the Replit webview URL.

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Deployment
The project is configured to deploy using Replit's autoscale deployment:
- **Build command:** `npm run build`
- **Run command:** `npx vite preview --host 0.0.0.0 --port`
- **Type:** Autoscale (stateless web application)

## User Preferences
No specific user preferences have been configured yet. The app uses default settings which can be customized through the Settings panel in the UI.

## Notes
- The application is in Portuguese (Portugal) as it's designed for Portuguese-speaking users with ADHD
- Tailwind CSS is loaded via CDN (not recommended for production but used in this build)
- All state is client-side; no backend database is required
