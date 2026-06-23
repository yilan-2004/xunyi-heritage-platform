// =========================================================
// localStorage 工具封装
// =========================================================

const PREFIX = 'xunyi:'

export function setItem(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.warn('[storage] setItem failed:', key, e)
  }
}

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch (e) {
    console.warn('[storage] getItem failed:', key, e)
    return fallback
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch (e) {
    console.warn('[storage] removeItem failed:', key, e)
  }
}

// 业务 key 常量
export const KEYS = {
  FAVORITES: 'favorites',          // 收藏的 heritage id 数组
  HISTORY:   'viewHistory',        // 浏览记录 [{ id, time }]
  SIGNUPS:   'activitySignups'     // 活动报名记录 [{ activityId, ... }]
}