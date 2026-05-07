const { allRecords, getFilterState } = require('../../utils/quote-utils')

const initialFilterState = getFilterState('', '')

Page({
  data: {
    totalCount: allRecords.length,
    nameKeyword: '',
    specKeyword: '',
    showNameDropdown: false,
    showSpecDropdown: false,
    resultCount: initialFilterState.resultCount,
    filteredNameOptions: initialFilterState.filteredNameOptions,
    filteredSpecOptions: initialFilterState.filteredSpecOptions,
    filteredRecords: initialFilterState.filteredRecords,
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '刀具报价查询',
    })
  },

  noop() {},

  updateFilterState(nextState) {
    const nameKeyword = Object.prototype.hasOwnProperty.call(nextState, 'nameKeyword')
      ? nextState.nameKeyword
      : this.data.nameKeyword
    const specKeyword = Object.prototype.hasOwnProperty.call(nextState, 'specKeyword')
      ? nextState.specKeyword
      : this.data.specKeyword

    this.setData({
      ...nextState,
      ...getFilterState(nameKeyword, specKeyword),
    })
  },

  closeAllDropdowns() {
    if (!this.data.showNameDropdown && !this.data.showSpecDropdown) {
      return
    }

    this.setData({
      showNameDropdown: false,
      showSpecDropdown: false,
    })
  },

  openNameDropdown() {
    this.updateFilterState({
      showNameDropdown: true,
      showSpecDropdown: false,
    })
  },

  handleNameInput(e) {
    this.updateFilterState({
      nameKeyword: e.detail.value,
      showNameDropdown: true,
      showSpecDropdown: false,
    })
  },

  toggleSpecDropdown() {
    this.updateFilterState({
      showNameDropdown: false,
      showSpecDropdown: !this.data.showSpecDropdown,
    })
  },

  selectNameOption(e) {
    this.updateFilterState({
      nameKeyword: e.currentTarget.dataset.value,
      showNameDropdown: false,
    })
  },

  selectSpecOption(e) {
    this.updateFilterState({
      specKeyword: e.currentTarget.dataset.value,
      showSpecDropdown: false,
    })
  },

  clearNameFilter() {
    this.updateFilterState({
      nameKeyword: '',
      showNameDropdown: false,
    })
  },

  clearSpecFilter() {
    this.updateFilterState({
      specKeyword: '',
      showSpecDropdown: false,
    })
  },

  clearFilters() {
    this.updateFilterState({
      nameKeyword: '',
      specKeyword: '',
      showNameDropdown: false,
      showSpecDropdown: false,
    })
  },

  goToTablePage() {
    wx.navigateTo({
      url: '/pages/table/index',
    })
  },
})
