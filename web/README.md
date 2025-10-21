# BetterNet Web

React + TypeScript + Vite + Tailwind CSS web application.

## Project Structure

```
web/
├── src/
│   ├── config/          # Configuration files
│   ├── services/        # API services
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles (Tailwind)
├── public/              # Static assets
├── .env.example         # Environment variables example
└── vite.config.ts       # Vite configuration
```

## Getting Started

### Install dependencies
```bash
npm install
```

### Setup environment variables
```bash
copy .env.example .env
```

Edit `.env` and configure your API endpoint if needed.

### Run development server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for production
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview production build
```bash
npm run preview
```

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Router** - Navigation (ready to use)

## Code Quality

### Run linter
```bash
npm run lint
```
