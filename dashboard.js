// dashboard.js
const express = require('express')
const path = require('path')
const IndicatorQuery = require('./query_indicator.js')

const app = express()
const PORT = process.env.PORT || 3000

// Initialize the database query handler
const indicatorQuery = new IndicatorQuery()

// Middleware
app.use(express.json())
app.use(express.static(__dirname))

// Serve the dashboard HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'))
})

// API Routes

// Get all indicators
app.get('/api/indicators', async (req, res) => {
  try {
    console.log('📊 Fetching all indicators...')
    const indicators = await indicatorQuery.getAllIndicators()
    console.log(`✅ Found ${indicators.length} indicators`)
    res.json(indicators)
  } catch (error) {
    console.error('❌ Error fetching indicators:', error)
    res.status(500).json({ error: 'Failed to fetch indicators' })
  }
})

// Get specific indicator data with time series
app.get('/api/indicator/:id', async (req, res) => {
  try {
    const { id } = req.params
    console.log(`📈 Fetching data for indicator: ${id}`)
    
    const data = await indicatorQuery.getIndicatorData(id)
    
    if (data.error) {
      console.log(`⚠️  Indicator not found: ${id}`)
      return res.status(404).json(data)
    }
    
    console.log(`✅ Successfully fetched data for ${data.indicator.name}`)
    console.log(`📊 Time series points: ${data.timeSeries.length}`)
    
    res.json(data)
  } catch (error) {
    console.error('❌ Error fetching indicator data:', error)
    res.status(500).json({ error: 'Failed to fetch indicator data' })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Economic Indicators Dashboard API is running'
  })
})

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('❌ Unhandled error:', error)
  res.status(500).json({ 
    error: 'Internal server error',
    message: error.message
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('🔄 Shutting down gracefully...')
  await indicatorQuery.close()
  process.exit(0)
})

process.on('SIGINT', async () => {
  console.log('🔄 Shutting down gracefully...')
  await indicatorQuery.close()
  process.exit(0)
})

// Start the server
app.listen(PORT, () => {
  console.log('🚀 Economic Indicators Dashboard Server Started!')
  console.log(`📊 Dashboard URL: http://localhost:${PORT}`)
  console.log(`🔧 API Health Check: http://localhost:${PORT}/api/health`)
  console.log(`📈 Available Indicators: http://localhost:${PORT}/api/indicators`)
  console.log('───────────────────────────────────────────────')
})

module.exports = app