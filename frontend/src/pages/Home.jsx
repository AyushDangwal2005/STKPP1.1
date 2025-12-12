import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-5xl font-bold text-white mb-6">
        AI-Powered <span className="text-blue-400">Stock Prediction</span>
      </h1>
      <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">
        Get real-time stock prices and AI-powered predictions using Hugging Face ML models and Google Gemini analysis.
      </p>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link to="/price" className="group">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20">
            <div className="text-4xl mb-4">📈</div>
            <h2 className="text-2xl font-semibold text-white mb-3">Live Price Checker</h2>
            <p className="text-gray-400">Get real-time stock prices from Yahoo Finance. Enter any stock symbol to see current market data.</p>
          </div>
        </Link>
        
        <Link to="/predict" className="group">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-green-500 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20">
            <div className="text-4xl mb-4">🤖</div>
            <h2 className="text-2xl font-semibold text-white mb-3">AI Prediction</h2>
            <p className="text-gray-400">Get trend predictions, confidence scores, and detailed AI analysis powered by Hugging Face and Gemini.</p>
          </div>
        </Link>
      </div>
      
      <div className="mt-16 bg-gray-800/30 rounded-xl p-8 max-w-3xl mx-auto border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">Powered By</h3>
        <div className="flex justify-center gap-8 flex-wrap">
          <div className="text-center">
            <div className="text-2xl mb-2">🤗</div>
            <span className="text-gray-400 text-sm">Hugging Face</span>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">✨</div>
            <span className="text-gray-400 text-sm">Google Gemini</span>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">📊</div>
            <span className="text-gray-400 text-sm">Yahoo Finance</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
