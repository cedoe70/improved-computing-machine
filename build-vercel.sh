#!/bin/bash

# Build the frontend
vite build

# Create api directory and build the serverless function  
mkdir -p api
cat > api/index.js << 'EOF'
import express from "express";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// CORS for Vercel
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Mock data for crypto APIs (embedded for serverless)
const mockCryptoData = [
  { rank: 1, name: "Bitcoin", symbol: "BTC", price: "$43,250.00", change: "+2.34%", marketCap: "$847.2B", volume: "$28.4B", isPositive: true },
  { rank: 2, name: "Ethereum", symbol: "ETH", price: "$2,650.00", change: "+1.87%", marketCap: "$318.7B", volume: "$15.2B", isPositive: true },
  { rank: 3, name: "BNB", symbol: "BNB", price: "$315.40", change: "-0.92%", marketCap: "$48.6B", volume: "$1.8B", isPositive: false },
  { rank: 4, name: "Cardano", symbol: "ADA", price: "$0.48", change: "+3.21%", marketCap: "$16.8B", volume: "$892M", isPositive: true },
  { rank: 5, name: "Solana", symbol: "SOL", price: "$95.30", change: "+5.67%", marketCap: "$41.2B", volume: "$2.1B", isPositive: true }
];

const mockMarketStats = {
  totalMarketCap: "$1.7T",
  volume24h: "$89.2B",
  btcDominance: "51.2%",
  activeCryptocurrencies: 2384
};

// Basic routes for demo
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString(), service: "CryptoFlow Vercel Backend" });
});

app.get("/api/crypto/prices", (req, res) => {
  res.json(mockCryptoData);
});

app.get("/api/market/stats", (req, res) => {
  res.json(mockMarketStats);
});

app.post("/api/newsletter/subscribe", (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, message: "Please provide a valid email address" });
  }
  res.json({ success: true, message: "Successfully subscribed to newsletter!" });
});

// Authentication endpoints (simplified for demo)
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "demo" && password === "demo") {
    res.json({
      success: true,
      message: "Login successful",
      sessionId: "demo-session-" + Date.now(),
      user: { id: "demo-user", username: "demo", email: "demo@cryptoflow.com", kycStatus: "approved" }
    });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials. Try username: demo, password: demo" });
  }
});

app.post("/api/auth/register", (req, res) => {
  const { username, email } = req.body;
  res.json({
    success: true,
    message: "Account created successfully",
    sessionId: "demo-session-" + Date.now(),
    user: { id: "demo-user", username, email, kycStatus: "pending" }
  });
});

app.get("/api/auth/user", (req, res) => {
  const sessionId = req.headers['authorization']?.replace('Bearer ', '');
  if (sessionId && sessionId.startsWith('demo-session-')) {
    res.json({ id: "demo-user", username: "demo", email: "demo@cryptoflow.com", kycStatus: "approved" });
  } else {
    res.status(401).json({ success: false, message: "Authentication required" });
  }
});

app.post("/api/auth/logout", (req, res) => {
  res.json({ success: true, message: "Logged out successfully" });
});

// Dashboard endpoints (simplified for demo)
app.get("/api/user/balances", (req, res) => {
  res.json({
    success: true,
    balances: [
      { id: "1", currency: "USD", balance: "1000.00", availableBalance: "1000.00", lockedBalance: "0.00" },
      { id: "2", currency: "BTC", balance: "0.00000000", availableBalance: "0.00000000", lockedBalance: "0.00000000" },
      { id: "3", currency: "ETH", balance: "0.00000000", availableBalance: "0.00000000", lockedBalance: "0.00000000" }
    ]
  });
});

app.get("/api/user/transactions", (req, res) => {
  res.json({ success: true, transactions: [] });
});

app.get("/api/user/kyc", (req, res) => {
  res.json({ success: true, kyc: { status: "approved" } });
});

export default app;
EOF

echo "Build completed for Vercel deployment"