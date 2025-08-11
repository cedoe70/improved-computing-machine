# CryptoFlow - Cryptocurrency Trading Platform

A modern, full-stack cryptocurrency trading platform built with React, TypeScript, and Express.js.

## Features

- 🔐 **User Authentication** - Secure login/register system with session management
- 📊 **Dashboard** - Comprehensive trading dashboard with portfolio overview
- 💰 **Multi-Currency Support** - Support for Bitcoin, Ethereum, BNB, ADA, SOL, and USD
- 🏦 **Deposit/Withdrawal** - Full wallet management system
- 📋 **KYC Verification** - Know Your Customer verification system
- 📈 **Real-time Market Data** - Live crypto price tracking and market statistics
- 🎨 **Modern UI** - Dark-themed interface with smooth animations
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and builds
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for accessible components
- **TanStack Query** for state management
- **React Hook Form** with Zod validation

### Backend
- **Express.js** with TypeScript
- **PostgreSQL** with Drizzle ORM
- **Session-based authentication**
- **RESTful API design**

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Push database schema
npm run db:push
```

## Deployment

### Vercel (Recommended)

This project is optimized for Vercel deployment:

1. Connect your GitHub repository to Vercel
2. Set the following environment variables:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - Any other required secrets

3. Deploy! The `vercel.json` configuration handles the build and routing automatically.

### Environment Variables

Required environment variables for production:

- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - Set to "production"

## Project Structure

```
├── client/           # React frontend
│   ├── src/
│   ├── components/   # Reusable UI components
│   ├── pages/        # Application pages
│   └── hooks/        # Custom React hooks
├── server/           # Express backend
│   ├── routes.ts     # API routes
│   └── storage.ts    # Database layer
├── shared/           # Shared types and schemas
├── api/              # Vercel serverless functions
└── dist/             # Built frontend assets
```

## Key Features

### Authentication System
- Secure user registration and login
- Session-based authentication with PostgreSQL storage
- Password hashing and validation
- Protected routes and middleware

### Trading Dashboard
- Portfolio overview with balance display
- Transaction history
- Deposit and withdrawal functionality
- KYC verification status
- Multi-currency support (BTC, ETH, BNB, ADA, SOL, USD)

### Market Data
- Real-time crypto price display
- Market statistics and trends
- Price ticker with live updates
- Market overview dashboard

### Modern UI/UX
- Dark theme optimized for trading
- Smooth animations and transitions
- Responsive design for all devices
- Accessible components with proper ARIA labels

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details