import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getStockPrice = async (symbol) => {
  const response = await api.get(`/price/${symbol}`)
  return response.data
}

export const getPrediction = async (symbol, includeAnalysis = true) => {
  const response = await api.post('/predict', {
    symbol,
    include_analysis: includeAnalysis,
  })
  return response.data
}

export const healthCheck = async () => {
  const response = await api.get('/health')
  return response.data
}

export default api
