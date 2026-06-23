// =========================================================
// 非遗地区字典(地图用)
// =========================================================
// geoCoord 仅用于在 ECharts 地图上定位时回退使用
// 数据涵盖平台重点展示的 8 个省份
export const REGIONS = [
  {
    key: '江苏', en: 'Jiangsu',
    desc: '江南文脉的腹地，吴文化、金陵文化、淮扬文化交汇。苏绣、云锦、昆曲、评弹等皆发源于此，被誉为"非遗的半壁江山"。',
    total: 28, national: 12,
    cover: '/images/regions/jiangsu.svg'
  },
  {
    key: '浙江', en: 'Zhejiang',
    desc: '越文化的发祥地，龙泉青瓷、西泠印篆、东阳木雕等技艺世代相承。诗画江南，文脉悠长。',
    total: 24, national: 10,
    cover: '/images/regions/zhejiang.svg'
  },
  {
    key: '北京', en: 'Beijing',
    desc: '京味文化的中心，景泰蓝、雕漆、京剧、抖空竹等皇家与市井技艺并存。',
    total: 18, national: 8,
    cover: '/images/regions/beijing.svg'
  },
  {
    key: '四川', en: 'Sichuan',
    desc: '川剧、川菜、蜀绣、竹编……巴蜀大地的烟火与诗意凝结其中。',
    total: 20, national: 7,
    cover: '/images/regions/sichuan.svg'
  },
  {
    key: '广东', en: 'Guangdong',
    desc: '岭南文化的窗口，醒狮、粤绣、凉茶、广彩……既传统又鲜活。',
    total: 16, national: 6,
    cover: '/images/regions/guangdong.svg'
  },
  {
    key: '福建', en: 'Fujian',
    desc: '闽南、客家、闽东多元文化共生，木偶戏、南音、漆线雕精巧绝伦。',
    total: 15, national: 6,
    cover: '/images/regions/fujian.svg'
  },
  {
    key: '陕西', en: 'Shaanxi',
    desc: '黄土高原上的文化厚土，剪纸、皮影、秦腔、泥塑传承千年。',
    total: 17, national: 5,
    cover: '/images/regions/shaanxi.svg'
  },
  {
    key: '云南', en: 'Yunnan',
    desc: '26 个民族的家园，扎染、银饰、傣锦、贝叶经……多元而神秘。',
    total: 14, national: 5,
    cover: '/images/regions/yunnan.svg'
  }
]

export const REGION_KEYS = REGIONS.map(r => r.key)