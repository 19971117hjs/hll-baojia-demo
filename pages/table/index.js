const { allRecords } = require('../../utils/quote-utils')

Page({
  data: {
    totalCount: allRecords.length,
    resultCount: allRecords.length,
    filteredRecords: allRecords,
  },

  onLoad() {},

  goBack() {
    wx.navigateBack()
  },
})
