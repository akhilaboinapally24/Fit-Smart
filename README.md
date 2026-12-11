# Fit Smart – Fitness Tracking Application

A full-stack fitness tracking starter project built with Node.js, Express, MongoDB, HTML, CSS and JavaScript.

## Features
- Reserve gym slots with member details, date, time and activity.
- Record workouts, duration, calories and notes.
- View recent bookings and workout logs.
- Browse trainer profiles and specialties.
- REST API for bookings, workouts and trainers.

## Requirements
- Node.js 18+
- MongoDB Community Server or a MongoDB Atlas connection

## Run locally
1. Open this folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` in `.env` to your local or Atlas connection string.
5. Run `npm run dev` (or `npm start`).
6. Visit `http://localhost:5000`.

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check server |
| GET, POST | `/api/bookings` | List/create bookings |
| DELETE | `/api/bookings/:id` | Cancel a booking |
| GET, POST | `/api/workouts` | List/create workout records |
| GET | `/api/trainers` | List trainer profiles |

## Notes
This is a portfolio-ready learning implementation, not a production health platform. Authentication, payment handling, role-based access and booking conflict prevention are not included. Add these before real-world deployment. Use sample data while demonstrating the project.
