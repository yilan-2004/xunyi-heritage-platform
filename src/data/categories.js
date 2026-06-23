// =========================================================
// 非遗分类字典
// =========================================================
export const CATEGORIES = [
  { key: '传统技艺', icon: 'i-ep-magic-stick', color: '#A64036', desc: '织造、锻造、烧制等古老技艺' },
  { key: '传统美术', icon: 'i-ep-picture', color: '#315C5A', desc: '绘画、雕塑、刺绣等造型艺术' },
  { key: '传统音乐', icon: 'i-ep-headset', color: '#B9975B', desc: '民歌、戏曲音乐、器乐' },
  { key: '传统舞蹈', icon: 'i-ep-music', color: '#A64036', desc: '民俗舞蹈、仪式舞蹈' },
  { key: '传统戏剧', icon: 'i-ep-video-camera', color: '#315C5A', desc: '戏曲剧种、傩戏、木偶戏' },
  { key: '民俗文化', icon: 'i-ep-sunny', color: '#B9975B', desc: '节庆、习俗、礼仪' },
  { key: '传统医药', icon: 'i-ep-first-aid-kit', color: '#A64036', desc: '中医、藏医、苗医' },
  { key: '民间文学', icon: 'i-ep-document', color: '#315C5A', desc: '史诗、传说、谚语' }
]

export const CATEGORY_KEYS = CATEGORIES.map(c => c.key)