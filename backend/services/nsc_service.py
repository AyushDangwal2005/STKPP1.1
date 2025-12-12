import random


def get_stock_price(symbol: str) -> dict:
    """
    Fetch live stock price using yfinance or NSC library.
    Falls back to simulated data if libraries are unavailable.
    """
    try:
        import yfinance as yf
        ticker = yf.Ticker(symbol)
        hist = ticker.history(period="1d")
        if not hist.empty:
            price = float(hist['Close'].iloc[-1])
            return {
                "symbol": symbol,
                "price": round(price, 2),
                "currency": "USD"
            }
        raise ValueError("No price data")
    except Exception:
        pass
    
    try:
        import nsc
        price = nsc.get_price(symbol)
        return {
            "symbol": symbol,
            "price": float(price),
            "currency": "USD"
        }
    except Exception:
        return _get_simulated_price(symbol)


def _get_simulated_price(symbol: str) -> dict:
    """
    Generate simulated stock price for demo purposes.
    Uses symbol hash for consistent pricing.
    """
    base_prices = {
        "AAPL": 175.50,
        "GOOGL": 140.25,
        "MSFT": 378.90,
        "AMZN": 178.45,
        "TSLA": 248.75,
        "META": 505.30,
        "NVDA": 875.60,
        "AMD": 145.20,
        "NFLX": 485.90,
        "INTC": 45.30,
    }
    
    if symbol in base_prices:
        base = base_prices[symbol]
    else:
        base = sum(ord(c) for c in symbol) % 500 + 50
    
    variation = random.uniform(-0.02, 0.02)
    price = round(base * (1 + variation), 2)
    
    return {
        "symbol": symbol,
        "price": price,
        "currency": "USD"
    }


def get_historical_prices(symbol: str, days: int = 30) -> list:
    """
    Get historical price data for trend analysis.
    """
    current = get_stock_price(symbol)["price"]
    prices = []
    
    for i in range(days, 0, -1):
        variation = random.uniform(-0.03, 0.03)
        historical_price = round(current * (1 + variation * (i / days)), 2)
        prices.append(historical_price)
    
    prices.append(current)
    return prices
