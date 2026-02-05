# Cricket Ground Booking Platform

## Project Structure
- `client`: Next.js Frontend
- `server`: Node.js/Express Backend

## Setup Instructions

### Backend
1. Navigate to `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example` (or use the one provided)
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on http://localhost:5000

### Frontend
1. Navigate to `client` directory: `cd client`
2. Install dependencies: `npm install`
3. create `.env.local`
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   Frontend runs on http://localhost:3000

## Features
- User Authentication (Login/Register)
- Ground Listing & Search
- Ground Details & Booking Request
- Real-time updates (Socket.io ready)
- Responsive UI with Tailwind and Framer Motion

## Deployment
- Frontend: Vercel (Import `client` folder)
- Backend: Render/Railway (Import `server` folder)
- Database: MongoDB Atlas
