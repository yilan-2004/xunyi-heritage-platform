import { defineStore } from 'pinia'
import { getItem, setItem, KEYS } from '@/utils/storage'

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    /** 收藏的 heritage id 列表 */
    favoriteIds: getItem(KEYS.FAVORITES, []),
    /** 浏览记录 [{ id, time }] */
    history: getItem(KEYS.HISTORY, [])
  }),

  getters: {
    /** 总收藏数 */
    favoriteCount: (state) => state.favoriteIds.length,
    /** 判断某项目是否已收藏 */
    isFavorited: (state) => (id) => state.favoriteIds.includes(id)
  },

  actions: {
    toggleFavorite(id) {
      const idx = this.favoriteIds.indexOf(id)
      const added = idx === -1
      if (added) {
        this.favoriteIds.unshift(id)
      } else {
        this.favoriteIds.splice(idx, 1)
      }
      this.persistFavorites()
      return added
    },

    addFavorite(id) {
      if (!this.favoriteIds.includes(id)) {
        this.favoriteIds.unshift(id)
        this.persistFavorites()
      }
    },

    removeFavorite(id) {
      const idx = this.favoriteIds.indexOf(id)
      if (idx !== -1) {
        this.favoriteIds.splice(idx, 1)
        this.persistFavorites()
      }
    },

    clearFavorites() {
      this.favoriteIds = []
      this.persistFavorites()
    },

    persistFavorites() {
      setItem(KEYS.FAVORITES, this.favoriteIds)
    },

    // ---------- 浏览记录 ----------
    addHistory(id) {
      // 重复的先去重
      this.history = this.history.filter(item => item.id !== id)
      // 头插
      this.history.unshift({ id, time: Date.now() })
      // 最多 10 条
      if (this.history.length > 10) this.history = this.history.slice(0, 10)
      setItem(KEYS.HISTORY, this.history)
    },

    clearHistory() {
      this.history = []
      setItem(KEYS.HISTORY, [])
    }
  }
})