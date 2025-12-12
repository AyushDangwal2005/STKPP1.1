from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import os

from services.nsc_service import get_stock_price
from ml_models.predictor import StockPredictor
from gemini_model.analyzer import GeminiAnalyzer

app = FastAPI(
    title="Stock Prediction API",
    description="API for live stock prices and AI-powered predictions",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

predictor = StockPredictor()
analyzer = GeminiAnalyzer()


class PredictionRequest(BaseModel):
    symbol: str
    include_analysis: Optional[bool] = True


class PriceResponse(BaseModel):
    symbol: str
    price: float
    currency: str
    status: str


class PredictionResponse(BaseModel):
    symbol: str
    current_price: float
    predicted_trend: str
    confidence_score: float
    price_target: Optional[float]
    analysis: Optional[str]
    recommendation: str


@app.get("/")
async def root():
    return {
        "message": "Stock Prediction API",
        "version": "1.0.0",
        "endpoints": {
            "price": "/price/{symbol}",
            "predict": "/predict"
        }
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


@app.get("/price/{symbol}", response_model=PriceResponse)
async def get_price(symbol: str):
    try:
        symbol = symbol.upper()
        price_data = get_stock_price(symbol)
        return PriceResponse(
            symbol=symbol,
            price=price_data["price"],
            currency=price_data.get("currency", "USD"),
            status="success"
        )
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Could not fetch price for {symbol}: {str(e)}")


@app.post("/predict", response_model=PredictionResponse)
async def predict_stock(request: PredictionRequest):
    try:
        symbol = request.symbol.upper()
        
        price_data = get_stock_price(symbol)
        current_price = price_data["price"]
        
        prediction = predictor.predict(symbol, current_price)
        
        analysis = None
        if request.include_analysis:
            analysis = analyzer.analyze(
                symbol=symbol,
                current_price=current_price,
                prediction=prediction
            )
        
        return PredictionResponse(
            symbol=symbol,
            current_price=current_price,
            predicted_trend=prediction["trend"],
            confidence_score=prediction["confidence"],
            price_target=prediction.get("price_target"),
            analysis=analysis,
            recommendation=prediction["recommendation"]
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
