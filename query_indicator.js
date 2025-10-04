// query_indicator.js
const HyperDB = require('hyperdb')
const def = require('./spec/hyperdb/index.js')

class IndicatorQuery {
  constructor(dbPath = './my-indicators.db') {
    this.db = HyperDB.rocks(dbPath, def)
  }

  // Utility function to get all entries from a collection
  async getAllEntries(collectionName, query = {}) {
    const stream = await this.db.find(collectionName, query)
    const entries = []
    
    for await (const entry of stream) {
      entries.push(entry)
    }
    
    return entries
  }

  // Get all indicators
  async getAllIndicators() {
    try {
      const indicators = await this.getAllEntries('@example/indicators')
      return indicators.map(indicator => ({
        id: indicator.indicator_id,
        name: indicator.indicator_name,
        unit: indicator.indicator_unit_of_measure,
        description: indicator.indicator_description
      }))
    } catch (error) {
      console.error('Error getting indicators:', error)
      return []
    }
  }

  // Get specific indicator details
  async getIndicator(indicatorId) {
    try {
      const indicator = await this.db.get('@example/indicators', { indicator_id: indicatorId })
      if (!indicator) return null
      
      return {
        id: indicator.indicator_id,
        name: indicator.indicator_name,
        unit: indicator.indicator_unit_of_measure,
        description: indicator.indicator_description
      }
    } catch (error) {
      console.error('Error getting indicator:', error)
      return null
    }
  }

  // Get time series data for an indicator
  async getTimeSeriesData(indicatorId) {
    try {
      const allTimeSeries = await this.getAllEntries('@example/timeseries')
      const indicatorData = allTimeSeries
        .filter(entry => entry.indicator_id === indicatorId)
        .sort((a, b) => a.year - b.year)
      
      return indicatorData.map(entry => ({
        year: entry.year,
        value: parseFloat(entry.value)
      }))
    } catch (error) {
      console.error('Error getting time series data:', error)
      return []
    }
  }

  // Get complete data for dashboard (indicator + time series)
  async getIndicatorData(indicatorId) {
    try {
      const indicator = await this.getIndicator(indicatorId)
      if (!indicator) {
        return { error: 'Indicator not found' }
      }

      const timeSeries = await this.getTimeSeriesData(indicatorId)
      
      return {
        indicator,
        timeSeries,
        chartData: {
          labels: timeSeries.map(d => d.year.toString()),
          values: timeSeries.map(d => d.value),
          unit: indicator.unit
        }
      }
    } catch (error) {
      console.error('Error getting indicator data:', error)
      return { error: error.message }
    }
  }

  // Close database connection
  async close() {
    await this.db.close()
  }
}

module.exports = IndicatorQuery