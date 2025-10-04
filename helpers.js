// helpers.js
exports.mapNameToLowerCase = (record, context) => {
  const name = record.name.toLowerCase().trim()
  return name ? [name] : []
}

exports.mapIndicatorId = (record, context) => {
  const id = record.indicator_id.toLowerCase().trim()
  return id ? [id] : []
}