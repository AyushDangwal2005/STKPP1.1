import { useState } from 'react'
import { getPrediction } from '../api/stockApi'

function Prediction() {
  const [symbol, setSymbol] = useState('')
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!symbol.trim()) return

    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const data = await getPrediction(symbol.trim().toUpperCase())
      setPrediction(data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to get prediction')
    } finally {
      setLoading(false)
    }
  }

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'BULLISH': return 'text-green-400 bg-green-900/50 border-green-500'
      case 'BEARISH': return 'text-red-400 bg-red-900/50 border-red-500'
      default: return 'text-yellow-400 bg-yellow-900/50 border-yellow-500'
    }
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.75) return 'bg-green-500'
    if (confidence >= 0.5) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">AI Stock Prediction</h1>
      
      <form onSubmit={handleSubmit} className="mb-8 max-w-xl mx-auto">
        <div className="flex gap-4">
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="Enter stock symbol (e.g., AAPL)"
            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-semibold rounded-lg transition"
          >
            {loading ? 'Analyzing...' : 'Predict'}
          </button>
        </div>
      </form>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-500 border-t-transparent"></div>
          <p className="text-gray-400 mt-4">Analyzing with AI models...</p>
        </div>
      )}

      {prediction && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center">
              <div className="text-gray-400 text-sm mb-1">Current Price</div>
              <div className="text-3xl font-bold text-white">
                ${prediction.current_price.toFixed(2)}
              </div>
              <div className="text-blue-400 font-semibold">{prediction.symbol}</div>
            </div>

            <div className={`backdrop-blur-sm border rounded-xl p-6 text-center ${getTrendColor(prediction.predicted_trend)}`}>
              <div className="text-sm mb-1 opacity-80">Predicted Trend</div>
              <div className="text-3xl font-bold">
                {prediction.predicted_trend}
              </div>
              <div className="text-sm opacity-80">
                {prediction.predicted_trend === 'BULLISH' ? '📈 Upward' : prediction.predicted_trend === 'BEARISH' ? '📉 Downward' : '➡️ Sideways'}
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center">
              <div className="text-gray-400 text-sm mb-1">Price Target</div>
              <div className="text-3xl font-bold text-white">
                ${prediction.price_target?.toFixed(2) || 'N/A'}
              </div>
              <div className={prediction.price_target > prediction.current_price ? 'text-green-400' : 'text-red-400'}>
                {prediction.price_target && (
                  <>
                    {((prediction.price_target - prediction.current_price) / prediction.current_price * 100).toFixed(1)}%
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-300">Confidence Score</span>
              <span className="text-white font-semibold">{(prediction.confidence_score * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${getConfidenceColor(prediction.confidence_score)}`}
                style={{ width: `${prediction.confidence_score * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-2">Recommendation</h3>
            <p className="text-gray-300 text-lg">{prediction.recommendation}</p>
          </div>

          {prediction.analysis && (
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">AI Analysis</h3>
              <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                {prediction.analysis}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Prediction
