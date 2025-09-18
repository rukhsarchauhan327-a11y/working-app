
# Quantity Price Calculator - Retro Futuristic Web App

A modern retro-styled calculator for precise quantity and price calculations.

## Features

- **Retro Robot Assistant**: Interactive animated robot guide
- **Weight & Volume Calculations**: Support for various units (kg, g, quintal, ton, liters, ml, gallons)
- **Smart Unit Conversion**: Automatic conversion between compatible units
- **Offline Calculation**: Works without internet connectivity
- **Responsive Design**: Works on desktop and mobile browsers
- **Retro Sound Effects**: Immersive audio feedback
- **Real-time Validation**: Input validation with custom notifications

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + TypeScript
- **Styling**: Tailwind CSS with custom retro animations
- **UI Components**: Radix UI primitives
- **Audio**: Web Audio API for sound effects
- **PWA Ready**: Service Worker support

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Start Production Server**:
   ```bash
   npm start
   ```

## Usage

1. **Select Category**: Choose between Weight or Volume calculations
2. **Set Base Rate**: Configure your price per unit
3. **Calculate**: 
   - Price Calculator: Enter price to get quantity
   - Quantity Calculator: Enter quantity to get price

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.tsx        # Main app with logo screen
│   │   ├── ChatCalculator.tsx  # Calculator interface
│   │   ├── index.css      # Styles and animations
│   │   └── main.tsx       # App entry point
│   ├── public/
│   └── index.html
├── server/                # Express backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── vite.ts           # Vite integration
└── shared/               # Shared types
```

## Deployment

The app is configured for Replit deployment:
- Development: Runs on port 5000 with hot reload
- Production: Serves static files and API from single Express server
- Auto-scale ready for production deployment

## Browser Support

- Modern browsers with ES2020+ support
- Web Audio API for sound effects
- Service Workers for offline functionality
- Responsive design for mobile and desktop
