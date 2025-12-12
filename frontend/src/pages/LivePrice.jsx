import { useState } from 'react'
import { getStockPrice } from '../api/stockApi'

function LivePrice() {
  const [symbol, setSymbol] = useState('')
  const [priceData, setPriceData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!symbol.trim()) return

    setLoading(true)
    setError(null)
    setPriceData(null)

    try {
      const data = await getStockPrice(symbol.trim().toUpperCase())
      setPriceData(data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to fetch stock price')
    } finally {
      setLoading(false)
    }
  }

  const popularStocks = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META']

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">Live Stock Price</h1>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-4">
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            placeholder="Enter stock symbol (e.g., AAPL)"
            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold rounded-lg transition"
          >
            {loading ? 'Loading...' : 'Get Price'}
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {popularStocks.map((stock) => (
          <button
            key={stock}
            onClick={() => setSymbol(stock)}
            className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-full text-sm transition"
          >
            {stock}
          </button>
        ))}
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {priceData && (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 text-center">
          <div className="text-gray-400 text-sm mb-2">Current Price</div>
          <div className="text-5xl font-bold text-white mb-2">
            ${priceData.price.toFixed(2)}
          </div>
          <div className="text-2xl font-semibold text-blue-400 mb-4">
            {priceData.symbol}
          </div>
          <div className="inline-block px-3 py-1 bg-green-900/50 text-green-400 rounded-full text-sm">
            {priceData.currency} • {priceData.status}
          </div>
        </div>
      )}
    </div>
  )
}

export default LivePrice
