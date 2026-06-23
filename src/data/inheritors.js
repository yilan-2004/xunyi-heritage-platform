// =========================================================
// 非遗传承人模拟数据
// =========================================================
const img = (name) => `/images/inheritors/${name}`

export const INHERITORS = [
  {
    id: 'i01',
    name: '李文瑛',
    title: '国家级代表性传承人',
    projectId: 'h001',
    projectName: '苏州刺绣',
    region: '江苏 · 苏州',
    years: 42,
    avatar: img('p-01.svg'),
    intro: '李文瑛,1962 年生于苏州刺绣世家,自幼随母亲学习苏绣技艺。她擅长劈丝,能将一根丝线劈成 1/64,作品以花鸟、人物为主,形象逼真,色彩典雅。她的代表作《猫》《金鱼》《牡丹亭》被誉为"苏绣新经典"。',
    quote: '每一针都带着呼吸,每一线都藏着时光。',
    works: [
      { name: '双面绣《猫》', year: 2010 },
      { name: '《金鱼戏水》', year: 2015 },
      { name: '《牡丹亭》长卷', year: 2018 }
    ]
  },
  {
    id: 'i02',
    name: '王锦华',
    title: '国家级代表性传承人',
    projectId: 'h002',
    projectName: '南京云锦',
    region: '江苏 · 南京',
    years: 38,
    avatar: img('p-02.svg'),
    intro: '王锦华,1965 年生于南京,云锦世家第四代传人。师从其父——云锦大师王树森,完整掌握"挑花结本""通经断纬"等绝技。复织了多件明清故宫流失的云锦珍品,被故宫博物院永久收藏。',
    quote: '云锦的每一寸,都连着祖先的呼吸。',
    works: [
      { name: '复织·明黄地云纹龙袍', year: 2008 },
      { name: '《百子图》', year: 2014 },
      { name: '《万字纹织金缎》', year: 2019 }
    ]
  },
  {
    id: 'i03',
    name: '陈韵秋',
    title: '江苏省代表性传承人',
    projectId: 'h003',
    projectName: '昆曲',
    region: '江苏 · 苏州',
    years: 35,
    avatar: img('p-03.svg'),
    intro: '陈韵秋,工闺门旦。生于昆曲世家,11 岁入江苏省戏剧学校。她嗓音婉转,身段优雅,主演《牡丹亭》《长生殿》《玉簪记》等经典剧目。多次出访欧美、东南亚演出,被誉为"东方夜莺"。',
    quote: '戏如人生,水磨腔里藏着千百种情。',
    works: [
      { name: '《牡丹亭》饰杜丽娘', year: 2005 },
      { name: '《长生殿》饰杨贵妃', year: 2012 },
      { name: '《玉簪记》饰陈妙常', year: 2017 }
    ]
  },
  {
    id: 'i04',
    name: '吴金枝',
    title: '国家级代表性传承人',
    projectId: 'h005',
    projectName: '桃花坞木版年画',
    region: '江苏 · 苏州',
    years: 50,
    avatar: img('p-04.svg'),
    intro: '吴金枝,1948 年生于苏州桃花坞。从小随父学习年画刻版技艺,精通全套流程。她的作品色彩鲜艳,线条流畅,既保留传统又融入时代元素。曾多次受邀至日本、法国办展。',
    quote: '一版一色,都是中国年的颜色。',
    works: [
      { name: '《一团和气》', year: 1998 },
      { name: '《姑苏繁华图》', year: 2010 },
      { name: '《岁朝清供》', year: 2019 }
    ]
  },
  {
    id: 'i05',
    name: '张明远',
    title: '国家级代表性传承人',
    projectId: 'h006',
    projectName: '景泰蓝',
    region: '北京',
    years: 45,
    avatar: img('p-05.svg'),
    intro: '张明远,1958 年生于北京。15 岁进北京工艺美术厂学艺,师从"十大景泰蓝大师"之一的钟连盛。他精通掐丝、点蓝、烧蓝等全部工序,作品屡获国家级金奖,被人民大会堂收藏。',
    quote: '铜与火的碰撞,蓝色就在那一刻诞生。',
    works: [
      { name: '《万向吉祥》大鼎', year: 2009 },
      { name: '《和平尊》', year: 2015 },
      { name: '《盛世和瓶》', year: 2020 }
    ]
  },
  {
    id: 'i06',
    name: '林浩川',
    title: '四川省代表性传承人',
    projectId: 'h007',
    projectName: '川剧变脸',
    region: '四川 · 成都',
    years: 30,
    avatar: img('p-06.svg'),
    intro: '林浩川,1968 年生于四川成都川剧世家。9 岁登台,精通川剧各行当,尤擅变脸绝技。他将传统变脸手法与现代舞台艺术结合,创造性地发展了"瞬间六变""九变同台"等高难度技法。',
    quote: '方寸脸谱,藏着川人千年的喜怒哀乐。',
    works: [
      { name: '《白蛇传》变脸版', year: 2007 },
      { name: '《火焰山》', year: 2014 },
      { name: '《巴蜀神韵》专场', year: 2021 }
    ]
  }
]

export function findInheritorById(id) {
  return INHERITORS.find(p => p.id === id)
}