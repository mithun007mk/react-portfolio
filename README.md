# React Developer Portfolio

A modern, responsive, dark-first developer portfolio built with **React (Vite)** and **Lucide Icons**, complete with a multi-stage **Docker + Nginx** production setup.

## Features
- **Dark / Light Theme Toggle** persisted in `localStorage`
- **Global Command Palette** (`Ctrl + K` / `Cmd + K`)
- **Interactive Mini Terminal** in the Hero section (`whoami`, `skills`, `docker ps`, `contact`, `clear`)
- **Bento Grid** for bio, categorized tech stack, and live local clock
- **Filterable Projects** (`All`, `Full-Stack`, `DevOps`, `AI / IoT`) with detailed architecture modals
- **Experience & Education Timeline**
- **Interactive Contact Form** with one-click email copy & toast feedback
- **Production-ready `Dockerfile`** (Multi-stage Node build + Nginx Alpine serve)

## Quick Start (Local)
```bash
npm install
npm run dev
```
Open `http://localhost:5173`.

## Quick Start (Docker + Nginx)
```bash
docker build -t my-portfolio:v1.0 .
docker run -p 8080:80 my-portfolio:v1.0
```
Open `http://localhost:8080`.

## Customize Your Content
Edit **`src/data/portfolioData.js`** to update your name, bio, email, social links, skills, projects, and timeline in one place.
