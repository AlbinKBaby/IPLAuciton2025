# IPL Auction Backend

This is the backend for the IPL Auction application built with Node.js, Express, and MongoDB.

## Features

- User authentication (JWT)
- Role-based access control (Admin, Team, Association)
- Player management
- Real-time bidding system
- Auction management
- Admin dashboard

## Prerequisites

- Node.js (v14 or later)
- MongoDB (local or Atlas)
- npm or yarn

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` and update the values:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## API Documentation

### Authentication

- `POST /api/users/register` - Register a new user (team or association)
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Players

- `GET /api/players` - Get all players (with filters)
- `GET /api/players/:id` - Get player by ID
- `POST /api/players` - Add a new player (association only)
- `POST /api/players/:id/bid` - Place a bid on a player (team only)
- `GET /api/players/my-players` - Get players added by the current association
- `GET /api/players/won` - Get players won by the current team

### Admin

- `GET /api/admin/users` - Get all users (admin only)
- `DELETE /api/admin/users/:id` - Delete a user (admin only)
- `PUT /api/players/:id/status` - Update player status (approve/reject)
- `GET /api/admin/players/pending` - Get all pending players

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT
- `NODE_ENV` - Environment (development/production)

## Development

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests (coming soon)

## License

MIT
