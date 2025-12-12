import os
from typing import Dict, Any, Optional


class GeminiAnalyzer:
    """
    Google Gemini AI integration for stock analysis and forecast explanation.
    Provides detailed market analysis, trend explanations, and investment insights.
    """
    
    def __init__(self):
        self.model = None
        self._initialize()
    
    def _initialize(self):
        """
        Initialize Google Gemini client.
        """
        try:
            import google.generativeai as genai
            
            api_key = os.environ.get("GEMINI_API_KEY")
            if api_key:
                genai.configure(api_key=api_key)
                self.model = genai.GenerativeModel('gemini-1.5-flash')
        except Exception as e:
            print(f"Gemini initialization skipped: {e}")
            self.model = None
    
    def analyze(self, symbol: str, current_price: float, prediction: Dict[str, Any]) -> Optional[str]:
        """
        Generate comprehensive stock analysis using Gemini AI.
        """
        if self.model:
            return self._gemini_analyze(symbol, current_price, prediction)
        return self._fallback_analyze(symbol, current_price, prediction)
    
    def _gemini_analyze(self, symbol: str, current_price: float, prediction: Dict[str, Any]) -> str:
        """
        Use Gemini AI to generate detailed stock analysis.
        """
        try:
            prompt = f"""
            Provide a brief, professional stock analysis for {symbol}:

            Current Data:
            - Symbol: {symbol}
            - Current Price: ${current_price}
            - Predicted Trend: {prediction['trend']}
            - Confidence Score: {prediction['confidence']:.1%}
            - Price Target: ${prediction.get('price_target', 'N/A')}
            - Recommendation: {prediction['recommendation']}

            Please provide:
            1. A 2-3 sentence market context
            2. Key factors supporting the {prediction['trend']} outlook
            3. Risk factors to consider
            4. A brief conclusion

            Keep the response concise (under 200 words) and professional.
            Do not provide specific financial advice or guarantees.
            """
            
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return self._fallback_analyze(symbol, current_price, prediction)
    
    def _fallback_analyze(self, symbol: str, current_price: float, prediction: Dict[str, Any]) -> str:
        """
        Generate rule-based analysis when Gemini is unavailable.
        """
        trend = prediction['trend']
        confidence = prediction['confidence']
        price_target = prediction.get('price_target', current_price)
        
        if trend == "BULLISH":
            outlook = "positive momentum"
            factors = "strong market sentiment, favorable technical indicators, and sector growth potential"
            risk = "market volatility and external economic factors"
        elif trend == "BEARISH":
            outlook = "downward pressure"
            factors = "weakening market sentiment, concerning technical signals, and sector headwinds"
            risk = "potential further decline if market conditions deteriorate"
        else:
            outlook = "consolidation phase"
            factors = "mixed market signals and balanced buying/selling pressure"
            risk = "sudden breakout in either direction"
        
        price_change = ((price_target - current_price) / current_price) * 100
        direction = "increase" if price_change > 0 else "decrease"
        
        analysis = f"""
**Market Analysis for {symbol}**

{symbol} is currently showing {outlook} with a confidence score of {confidence:.1%}. The stock is trading at ${current_price:.2f} with a projected {direction} to ${price_target:.2f} ({price_change:+.1f}%).

**Key Factors:**
The {trend.lower()} outlook is supported by {factors}.

**Risk Considerations:**
Investors should be aware of {risk}. As with all investments, past performance does not guarantee future results.

**Conclusion:**
Based on current analysis, the recommendation is: {prediction['recommendation']}. Monitor market conditions and adjust positions accordingly.

*Disclaimer: This analysis is for informational purposes only and should not be considered financial advice.*
        """.strip()
        
        return analysis
