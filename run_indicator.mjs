// run_indicator.mjs
import HyperDB from 'hyperdb'
import def from './spec/hyperdb/index.js'

// first choose your engine
const db = HyperDB.rocks('./my-indicators.db', def)

// Utility function to get all entries from a collection
async function getAllEntries(db, collectionName, query = {}) {
  const stream = await db.find(collectionName, query)
  const entries = []
  
  for await (const entry of stream) {
    entries.push(entry)
  }
  
  return entries
}

console.log("=== Adding Economic Indicators ===")

// Add economic indicators
await db.insert('@example/indicators', {
  indicator_id: 'GDP_USD',
  indicator_name: 'Gross Domestic Product',
  indicator_unit_of_measure: 'USD Billions',
  indicator_description: 'Total value of goods and services produced in the economy'
})

await db.insert('@example/indicators', {
  indicator_id: 'INFLATION_RATE',
  indicator_name: 'Inflation Rate',
  indicator_unit_of_measure: 'Percentage',
  indicator_description: 'Annual percentage change in consumer price index'
})

await db.insert('@example/indicators', {
  indicator_id: 'UNEMPLOYMENT_RATE',
  indicator_name: 'Unemployment Rate',
  indicator_unit_of_measure: 'Percentage',
  indicator_description: 'Percentage of labor force that is unemployed'
})

await db.insert('@example/indicators', {
  indicator_id: 'POPULATION',
  indicator_name: 'Total Population',
  indicator_unit_of_measure: 'Millions',
  indicator_description: 'Total population count'
})

console.log("=== Adding Time Series Data ===")

// Add GDP time series data (2010-2024)
const gdpValues = ["14992", "15543", "16197", "16785", "17527", "18037", "18625", "19519", "20580", "21433", "20953", "23315", "25462", "27360", "28781"]
for (let i = 0; i < gdpValues.length; i++) {
  await db.insert('@example/timeseries', {
    indicator_id: 'GDP_USD',
    year: 2010 + i,
    value: gdpValues[i]
  })
}

// Add Inflation Rate time series data (2010-2024)
const inflationValues = ["1.6", "3.1", "2.1", "0.1", "0.1", "1.3", "2.1", "2.4", "1.8", "2.3", "1.2", "4.7", "8.0", "4.1", "3.2"]
for (let i = 0; i < inflationValues.length; i++) {
  await db.insert('@example/timeseries', {
    indicator_id: 'INFLATION_RATE',
    year: 2010 + i,
    value: inflationValues[i]
  })
}

// Add Unemployment Rate time series data (2010-2024)
const unemploymentValues = ["9.6", "8.9", "8.1", "6.2", "5.3", "4.9", "4.4", "3.9", "3.7", "8.1", "5.4", "3.6", "3.5", "3.7", "4.0"]
for (let i = 0; i < unemploymentValues.length; i++) {
  await db.insert('@example/timeseries', {
    indicator_id: 'UNEMPLOYMENT_RATE',
    year: 2010 + i,
    value: unemploymentValues[i]
  })
}

// Add Population time series data (2010-2024)
const populationValues = ["309.3", "311.6", "313.9", "316.1", "318.4", "320.7", "323.1", "325.7", "327.2", "328.2", "329.5", "331.9", "333.3", "334.9", "336.8"]
for (let i = 0; i < populationValues.length; i++) {
  await db.insert('@example/timeseries', {
    indicator_id: 'POPULATION',
    year: 2010 + i,
    value: populationValues[i]
  })
}

await db.flush() // commit changes

console.log("Data insertion completed!")

console.log("\n=== Querying All Indicators ===")

// Query all indicators
try {
  const allIndicators = await getAllEntries(db, '@example/indicators')
  console.log(`Found ${allIndicators.length} indicators:`)
  
  allIndicators.forEach((indicator, index) => {
    console.log(`\n${index + 1}. ${indicator.indicator_name} (${indicator.indicator_id})`)
    console.log(`   Unit: ${indicator.indicator_unit_of_measure}`)
    console.log(`   Description: ${indicator.indicator_description}`)
  })
} catch (error) {
  console.log('Error getting indicators:', error.message)
}

console.log("\n=== Querying All Time Series Data ===")

// Query all time series data
try {
  const allTimeSeries = await getAllEntries(db, '@example/timeseries')
  console.log(`\nFound ${allTimeSeries.length} time series data points`)
  
  // Group by indicator
  const groupedData = {}
  allTimeSeries.forEach(entry => {
    if (!groupedData[entry.indicator_id]) {
      groupedData[entry.indicator_id] = []
    }
    groupedData[entry.indicator_id].push(entry)
  })
  
  // Display grouped data
  Object.keys(groupedData).forEach(indicatorId => {
    console.log(`\n--- ${indicatorId} Time Series ---`)
    groupedData[indicatorId]
      .sort((a, b) => a.year - b.year)
      .forEach(entry => {
        console.log(`   ${entry.year}: ${entry.value}`)
      })
  })
} catch (error) {
  console.log('Error getting time series:', error.message)
}

console.log("\n=== Querying Specific Indicator Data ===")

// Query specific indicator
try {
  const gdpIndicator = await db.get('@example/indicators', { indicator_id: 'GDP_USD' })
  console.log('\nGDP Indicator Details:', gdpIndicator)
  
  // Get GDP time series for recent years
  const gdpTimeSeries = await getAllEntries(db, '@example/timeseries', {})
  const gdpData = gdpTimeSeries
    .filter(entry => entry.indicator_id === 'GDP_USD' && entry.year >= 2020)
    .sort((a, b) => a.year - b.year)
  
  console.log('\nGDP Data (2020-2024):')
  gdpData.forEach(entry => {
    console.log(`   ${entry.year}: $${entry.value} billion`)
  })
} catch (error) {
  console.log('Error getting specific data:', error.message)
}