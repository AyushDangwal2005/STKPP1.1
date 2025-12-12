# Stock Prediction AI - Full-Stack Application

## Overview
A comprehensive stock prediction platform with React frontend and Python FastAPI backend, featuring live stock prices via yfinance, AI-powered predictions using Hugging Face models, and detailed analysis from Google Gemini.

## Project Structure
```
project-root/
├── frontend/          # React.js (Vercel-ready)
│   ├── src/
│   │   ├── pages/     # Home, LivePrice, Prediction
│   │   ├── api/       # API integration layer
│   │   └── App.jsx    # Main app with routing
│   ├── package.json
│   └── vite.config.js
│
├── backend/           # Python FastAPI (Railway-ready)
│   ├── main.py        # FastAPI app and endpoints
│   ├── services/      # NSC/yfinance price service
│   ├── ml_models/     # Hugging Face predictor
│   ├── gemini_model/  # Gemini AI analyzer
│   └── requirements.txt
│
└── .gitignore
```

## API Endpoints
- `GET /` - API information
- `GET /health` - Health check
- `GET /price/{symbol}` - Get live stock price
- `POST /predict` - Get AI-powered stock prediction with analysis

## Environment Variables

### Backend
- `GEMINI_API_KEY` - Google Gemini API key for AI analysis
- `HUGGING_FACE_API_KEY` - Hugging Face API key for ML models

### Frontend
- `VITE_API_URL` - Backend API URL (Railway URL for production)

## Running Locally

### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Deployment

### Frontend (Vercel)
- Set root directory: `frontend/`
- Build command: `npm run build`
- Output directory: `dist`
- Environment: `VITE_API_URL=https://your-railway-url.railway.app`

### Backend (Railway)
- Set root directory: `backend/`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Add environment variables: `GEMINI_API_KEY`, `HUGGING_FACE_API_KEY`

## Features
1. **Live Price Checker** - Real-time stock prices from Yahoo Finance
2. **AI Stock Prediction** - Trend prediction with confidence scores
3. **Gemini Analysis** - Detailed market analysis and insights
4. **Model Output Display** - Clear visualization of predictions

## Recent Changes
- December 12, 2025: Initial project setup with full-stack architecture
