// build_indicator.js
const Hyperschema = require('hyperschema')
const HyperDB = require('hyperdb/builder')

const SCHEMA_DIR = './spec/hyperschema' // where the schema definitions are written
const DB_DIR = './spec/hyperdb' // Where to install db definition

// Hyperschema definitions
const schema = Hyperschema.from(SCHEMA_DIR)
const example = schema.namespace('example')

// Define 'indicators'
example.register({
  name: 'indicators',
  compact: true,
  fields: [
    {
      name: 'indicator_id',
      type: 'string',
      required: true,
    },
    {
      name: 'indicator_name',
      type: 'string',
      required: true,
    },
    {
      name: 'indicator_unit_of_measure',
      type: 'string',
      required: true,
    },
    {
      name: 'indicator_description',
      type: 'string',
      required: true,
    },
  ]
})

// Define 'timeseries'
example.register({
  name: 'timeseries',
  compact: true,
  fields: [
    {
      name: 'indicator_id',
      type: 'string',
      required: true,
    },
    {
      name: 'year',
      type: 'uint',
      required: true,
    },
    {
      name: 'value',
      type: 'string',
      required: true,
    },
  ]
})

Hyperschema.toDisk(schema)

// Hyperdb collection definitions
const db = HyperDB.from(SCHEMA_DIR, DB_DIR)
const exampleDB = db.namespace('example')

// Import helpers
exampleDB.require('./helpers.js')

// Define collections of structs
exampleDB.collections.register({
  name: 'indicators',
  schema: '@example/indicators',
  key: ['indicator_id']
})

exampleDB.collections.register({
  name: 'timeseries',
  schema: '@example/timeseries',
  key: ['indicator_id', 'year']
})

HyperDB.toDisk(db)