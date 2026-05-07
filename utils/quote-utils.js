const { rawRecords } = require('../data/knife-quotes')

const MAX_OPTION_COUNT = 40

const allRecords = rawRecords.map((item) => ({
  rowNo: item[0],
  code: item[1],
  name: item[2],
  spec: item[3],
  unit: item[4],
  price: item[5],
  remark: item[6] || '-',
}))

function normalizeKeyword(value) {
  return (value || '').trim().toLowerCase()
}

function includesKeyword(value, keyword) {
  return !keyword || value.toLowerCase().includes(keyword)
}

function dedupeOptions(records, key, keyword) {
  const list = []
  const seen = new Set()

  records.forEach((record) => {
    const value = record[key]
    if (!value || seen.has(value) || !includesKeyword(value, keyword)) {
      return
    }

    seen.add(value)
    list.push(value)
  })

  return list.slice(0, MAX_OPTION_COUNT)
}

function filterRecords(nameKeyword, specKeyword) {
  const normalizedName = normalizeKeyword(nameKeyword)
  const normalizedSpec = normalizeKeyword(specKeyword)

  return allRecords.filter((record) => (
    includesKeyword(record.name, normalizedName) &&
    includesKeyword(record.spec, normalizedSpec)
  ))
}

function getNameOptions(nameKeyword, specKeyword) {
  const normalizedName = normalizeKeyword(nameKeyword)
  const normalizedSpec = normalizeKeyword(specKeyword)
  const candidateRecords = allRecords.filter((record) => includesKeyword(record.spec, normalizedSpec))
  return dedupeOptions(candidateRecords, 'name', normalizedName)
}

function getSpecOptions(nameKeyword, specKeyword) {
  const normalizedName = normalizeKeyword(nameKeyword)
  const candidateRecords = allRecords.filter((record) => includesKeyword(record.name, normalizedName))
  return dedupeOptions(candidateRecords, 'spec', '')
}

function getFilterState(nameKeyword, specKeyword) {
  const filteredRecords = filterRecords(nameKeyword, specKeyword)

  return {
    filteredRecords,
    filteredNameOptions: getNameOptions(nameKeyword, specKeyword),
    filteredSpecOptions: getSpecOptions(nameKeyword, specKeyword),
    resultCount: filteredRecords.length,
  }
}

function encodeQueryValue(value) {
  return encodeURIComponent(value || '')
}

module.exports = {
  allRecords,
  getFilterState,
  encodeQueryValue,
}
