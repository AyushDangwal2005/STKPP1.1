import { Routes, Route, Link } from 'react-router-dom'
import LivePrice from './pages/LivePrice'
import Prediction from './pages/Prediction'
import Home from './pages/Home'

function App() {
  return (
    <div className="min-h-screen">
      <nav className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-2xl font-bold text-white">
              Stock<span className="text-blue-400">AI</span>
            </Link>
            <div className="flex space-x-4">
              <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
                Home
              </Link>
              <Link to="/price" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
                Live Price
              </Link>
              <Link to="/predict" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition">
                Prediction
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/price" element={<LivePrice />} />
          <Route path="/predict" element={<Prediction />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
