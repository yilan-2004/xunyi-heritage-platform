// =========================================================
// 非遗项目模拟数据
// =========================================================
// 图片策略:多数使用矢量 SVG 主题占位(精准主题 + 新中式风格),
//          少量 (h-real-01/02/03) 使用真实 Unsplash 摄影图(陶艺/瓷器/茶具)。

const img = (name) => `/images/heritage/${name}`

export const HERITAGE_LIST = [
  {
    id: 'h001',
    name: '苏州刺绣',
    englishName: 'Suzhou Embroidery',
    category: '传统美术',
    region: '江苏',
    city: '苏州',
    level: '世界级',
    cover: img('heritage-01.svg'),
    banner: img('heritage-banner.svg'),
    summary: '以针为笔、以线为墨,将江南的婉约与时光的细腻,绣进一寸寸素绢。',
    history: '苏绣起源于三国时期,发展于宋元,兴盛于明清。至今已有 2000 余年历史,与湘绣、蜀绣、粤绣并称"中国四大名绣"。清代是苏绣的全盛时期,皇室龙袍、官服补子多出自苏绣艺人之手。',
    value: '苏绣被誉为"东方明珠",2006 年入选首批国家级非物质文化遗产名录。它不仅是中国丝织工艺的巅峰,更是江南文化精神的具体呈现——温润、雅致、不张扬却直入心底。',
    features: '劈丝分缕,可将一根丝线劈成 1/48 乃至 1/64;针法多达四十余种,平针、套针、滚针、旋针各臻其妙;讲究"平、齐、细、密、和、光、顺、匀"八字诀。',
    process: [
      { step: '设计画稿', desc: '由画师创作白描底稿,确定题材、构图与色彩。' },
      { step: '选择底料', desc: '精选细密均匀的素绢或缎面,绷于绣架之上。' },
      { step: '配置丝线', desc: '将丝线劈为细缕,按色号分类,染色后备用。' },
      { step: '绷架固定', desc: '将底料以等张力绷紧于绣架,保持平整。' },
      { step: '分层刺绣', desc: '由远及近、由浅入深,逐层运针,呈现立体感。' },
      { step: '修整装裱', desc: '绣毕修剪余线,熨烫平整,装裱成卷轴或镜框。' }
    ],
    gallery: [
      img('heritage-01.svg'),
      img('h-real-03.jpg'),
      img('heritage-15.svg'),
      img('heritage-16.svg')
    ],
    inheritorId: 'i01',
    recommendIds: ['h002', 'h005', 'h010'],
    views: 12864,
    favorites: 893
  },
  {
    id: 'h002',
    name: '南京云锦',
    englishName: 'Nanjing Yunjin',
    category: '传统技艺',
    region: '江苏',
    city: '南京',
    level: '世界级',
    cover: img('heritage-02.svg'),
    banner: img('heritage-banner.svg'),
    summary: '寸锦寸金,集丝织工艺之大成,被誉为"东方瑰宝"。',
    history: '南京云锦因色泽光丽灿烂,美如天上云霞而得名。其织造可追溯至东晋,成熟于元,盛于明清,长期作为皇家御用贡品,专织龙袍、官服和宫廷装饰。',
    value: '云锦被联合国教科文组织列入人类非物质文化遗产代表作名录。它把中国古代丝织技艺推至难以企及的高度,是中国纺织工艺的巅峰。',
    features: '采用"挑花结本"——用丝线在纸上打结形成程序,织造时由两人上下配合,"挑花"和"织手"协作完成;一天仅能织出 5-6 厘米,故有"寸锦寸金"之说。',
    process: [
      { step: '设计纹样', desc: '由设计师绘制宫廷纹样,造型庄重华丽。' },
      { step: '挑花结本', desc: '将纹样按经纬密度打成"花本"程序,决定织造图案。' },
      { step: '准备丝线', desc: '蚕丝染色,真金线捶打成薄如蝉翼的金箔丝线。' },
      { step: '装机织造', desc: '两人配合,挑花工提经线,织手投梭打纬。' },
      { step: '整理检验', desc: '织毕拆机整理,逐寸检查质量与花色。' }
    ],
    gallery: [
      img('heritage-02.svg'),
      img('heritage-15.svg'),
      img('heritage-16.svg')
    ],
    inheritorId: 'i02',
    recommendIds: ['h001', 'h012', 'h006'],
    views: 9876,
    favorites: 721
  },
  {
    id: 'h003',
    name: '昆曲',
    englishName: 'Kunqu Opera',
    category: '传统戏剧',
    region: '江苏',
    city: '昆山',
    level: '世界级',
    cover: img('heritage-03.svg'),
    banner: img('inheritance-banner.svg'),
    summary: '百戏之祖,水磨腔里藏着六百年的江南旧梦。',
    history: '昆曲元末明初起源于江苏昆山,至今已有六百多年历史。明代中叶至清代中叶,昆曲一直是中国的"国剧",对京剧、越剧、川剧等剧种影响深远。2001 年被联合国教科文组织列为"人类口述和非物质遗产代表作"。',
    value: '昆曲集文学、音乐、舞蹈、美术于一体,是中华传统艺术的集大成者。其婉转的水磨腔,塑造了中国戏曲美学的最高范式。',
    features: '唱腔讲究"水磨调",以细腻婉转著称;表演重视程式化的身段;剧目以《牡丹亭》《长生殿》《桃花扇》为代表,文辞典雅,意境深远。',
    process: [
      { step: '剧本研习', desc: '演员需熟读剧本,把握曲词意境与情感脉络。' },
      { step: '唱腔训练', desc: '跟随曲师练习水磨腔的吐字运气,把握"以字行腔"。' },
      { step: '身段学习', desc: '学习圆场、亮相、眼神、手势等程式化动作。' },
      { step: '走台排练', desc: '与乐队、对手对戏,磨合节奏与情感。' },
      { step: '彩排演出', desc: '化妆着装正式彩排,经老师验收后方可登台。' }
    ],
    gallery: [
      img('heritage-03.svg'),
      img('inheritance-banner.svg'),
      img('heritage-16.svg')
    ],
    inheritorId: 'i03',
    recommendIds: ['h004', 'h009', 'h007'],
    views: 8234,
    favorites: 645
  },
  {
    id: 'h004',
    name: '苏州评弹',
    englishName: 'Suzhou Pingtan',
    category: '传统音乐',
    region: '江苏',
    city: '苏州',
    level: '国家级',
    cover: img('heritage-04.svg'),
    banner: img('heritage-banner.svg'),
    summary: '吴侬软语,琵琶三弦里流转的江南旧事。',
    history: '苏州评弹是评话和弹词的总称,起源于明代,兴盛于清代。以苏州方言演唱,流行于江苏南部、浙江北部和上海一带,是江南市井文化的代表。',
    value: '评弹被誉为"江南文化活化石",承载着丰富的市井记忆与文人情怀。其艺术形式简洁而韵味无穷,体现了江南人含蓄细腻的审美趣味。',
    features: '说噱弹唱,一人多角;伴奏以琵琶、三弦为主;语言使用苏州方言,咬字软糯,节奏舒缓;长篇可连说数月,称为"书场"。',
    process: [
      { step: '脚本背诵', desc: '艺人需熟背数万字长篇脚本,练就过硬口功。' },
      { step: '乐器练习', desc: '琵琶三弦指法,拨弹节奏与唱腔配合。' },
      { step: '说表训练', desc: '练习"说表"——叙事、描摹、抒情、评议。' },
      { step: '书场实践', desc: '在茶馆书场登台,接受听客反馈打磨技艺。' }
    ],
    gallery: [
      img('heritage-04.svg'),
      img('heritage-13.svg'),
      img('heritage-15.svg')
    ],
    inheritorId: 'i03',
    recommendIds: ['h003', 'h001', 'h002'],
    views: 6234,
    favorites: 412
  },
  {
    id: 'h005',
    name: '桃花坞木版年画',
    englishName: 'Taohuawu New Year Paintings',
    category: '传统美术',
    region: '江苏',
    city: '苏州',
    level: '国家级',
    cover: img('heritage-05.svg'),
    banner: img('heritage-banner.svg'),
    summary: '朱版春意,一版一色里印出中国人的年节期盼。',
    history: '桃花坞木版年画源于宋代雕版印刷工艺,明末清初在苏州桃花坞一带形成独特风格,与天津杨柳青并称"南桃北柳"。曾远销日本,对日本浮世绘产生深远影响。',
    value: '桃花坞年画是中国民间美术的代表,蕴含丰富的民俗学、宗教学、艺术学信息,被誉为"东方古艺术之花"。',
    features: '采用木版套色印刷,一幅画由多块雕版套印而成;色彩以红、黄、蓝、绿、紫为主;题材多为门神、灶君、戏曲故事和江南民俗。',
    process: [
      { step: '画稿创作', desc: '画师起稿,确定构图和色彩稿。' },
      { step: '刻版', desc: '将画稿反向贴于梨木板,雕匠精细刻出线版与色版。' },
      { step: '调色', desc: '将矿物、植物颜料调入桃胶,制成印刷色墨。' },
      { step: '套印', desc: '在固定位置逐版套印,通常需 4-6 版。' },
      { step: '晾干装裱', desc: '印毕悬挂晾干,装裱或裁切成单张成品。' }
    ],
    gallery: [
      img('heritage-05.svg'),
      img('heritage-10.svg'),
      img('heritage-16.svg')
    ],
    inheritorId: 'i04',
    recommendIds: ['h001', 'h010', 'h008'],
    views: 5432,
    favorites: 389
  },
  {
    id: 'h006',
    name: '景泰蓝',
    englishName: 'Cloisonné Enamel',
    category: '传统技艺',
    region: '北京',
    city: '北京',
    level: '国家级',
    cover: img('heritage-06.svg'),
    banner: img('heritage-banner.svg'),
    summary: '铜胎掐丝,点蓝之间流淌的宫廷绝艺。',
    history: '景泰蓝学名"铜胎掐丝珐琅",在元代从阿拉伯地区传入中国,至明代景泰年间工艺成熟,因多以蓝釉为主色,故得名"景泰蓝"。',
    value: '景泰蓝是北京最具代表性的工艺美术之一,曾长期为皇家御用。其工艺融合青铜、瓷器、绘画等多种技艺,具有极高的艺术价值。',
    features: '以铜为胎,细铜丝掐出花纹焊于胎上,填入珐琅釉料,反复烧制打磨;工序繁复,需经制胎、掐丝、点蓝、烧蓝、磨光、镀金等十余道工序。',
    process: [
      { step: '制胎', desc: '将紫铜板锤打塑形,制成瓶、罐、盘等器形。' },
      { step: '掐丝', desc: '将细铜丝掰成花纹,粘焊于胎体之上。' },
      { step: '点蓝', desc: '用小勺将珐琅釉料填入铜丝纹饰间隙。' },
      { step: '烧蓝', desc: '入窑 800 度高温烧制,使釉料熔融与胎体结合。' },
      { step: '磨光', desc: '反复打磨表面,使釉面光亮平整。' },
      { step: '镀金', desc: '在铜丝露出的部分镀金,显出金色线条。' }
    ],
    gallery: [
      img('heritage-06.svg'),
      img('heritage-02.svg'),
      img('heritage-16.svg')
    ],
    inheritorId: 'i05',
    recommendIds: ['h002', 'h012', 'h005'],
    views: 7123,
    favorites: 567
  },
  {
    id: 'h007',
    name: '川剧变脸',
    englishName: 'Sichuan Opera Face-Changing',
    category: '传统戏剧',
    region: '四川',
    city: '成都',
    level: '国家级',
    cover: img('heritage-07.svg'),
    banner: img('inheritance-banner.svg'),
    summary: '弹指一挥间,喜怒哀乐皆在方寸脸谱之上。',
    history: '川剧变脸是川剧表演艺术中特有的绝技,源于传统戏曲的脸谱艺术,清末民初发展成型,用于表现剧中人物情绪的骤然变化。',
    value: '变脸是川剧最具辨识度的艺术标志,被誉为"中国戏曲界的瑰宝"。它将戏曲的脸谱艺术推向极限,体现了民间艺术的智慧与想象力。',
    features: '变脸手法多达十余种,包括抹脸、吹脸、扯脸、运气、贴脸等;速度极快,几乎在眨眼之间完成;表演融合戏曲身段、特技与机关设计。',
    process: [
      { step: '脸谱设计', desc: '根据角色性格与剧情,设计不同色彩的脸谱图案。' },
      { step: '脸谱制作', desc: '在薄绸、纸质或特殊材料上绘制脸谱。' },
      { step: '暗藏机关', desc: '将多张脸谱预先藏于演员帽、衣、袖中。' },
      { step: '彩排练习', desc: '反复练习变脸手法,做到天衣无缝。' },
      { step: '登台演出', desc: '在戏曲剧情关键处瞬间变脸,引发观众惊叹。' }
    ],
    gallery: [
      img('heritage-07.svg'),
      img('heritage-03.svg'),
      img('heritage-08.svg')
    ],
    inheritorId: 'i06',
    recommendIds: ['h003', 'h009', 'h008'],
    views: 11234,
    favorites: 1023
  },
  {
    id: 'h008',
    name: '广东醒狮',
    englishName: 'Guangdong Lion Dance',
    category: '传统舞蹈',
    region: '广东',
    city: '佛山',
    level: '国家级',
    cover: img('heritage-08.svg'),
    banner: img('inheritance-banner.svg'),
    summary: '鼓声雷动,雄狮腾跃,岭南大地的精神图腾。',
    history: '广东醒狮起源于明代,距今已有 500 多年历史。每逢节庆、开业、喜事,广东人都会请舞狮助庆,寓意驱邪避害、招财进宝。',
    value: '醒狮是岭南文化的标志性符号,凝聚着粤人尚武、团结、重情的精神内核。醒狮文化广泛流传于全球华人社区,是连接海内外华人的文化纽带。',
    features: '狮子造型威武生动,狮头以竹篾、纸、绸为骨架;表演融合武术、舞蹈与杂技;鼓、锣、镲三件打击乐配合节奏;讲究"采青"环节。',
    process: [
      { step: '扎作狮头', desc: '以竹篾扎骨架,贴纸塑形,绘制狮面。' },
      { step: '缝制狮被', desc: '用彩色绒布或绸缎缝制狮身披风。' },
      { step: '基本功训练', desc: '练习马步、弓步、跳跃等武术基本功。' },
      { step: '狮艺套路', desc: '学习"采青""过梅花桩"等经典套路。' },
      { step: '鼓乐配合', desc: '与鼓、锣、镲配合,磨合表演节奏。' }
    ],
    gallery: [
      img('heritage-08.svg'),
      img('heritage-07.svg'),
      img('heritage-05.svg')
    ],
    inheritorId: 'i01',
    recommendIds: ['h007', 'h005', 'h009'],
    views: 8567,
    favorites: 678
  },
  {
    id: 'h009',
    name: '福建木偶戏',
    englishName: 'Fujian Puppet Show',
    category: '传统戏剧',
    region: '福建',
    city: '泉州',
    level: '国家级',
    cover: img('heritage-09.svg'),
    banner: img('inheritance-banner.svg'),
    summary: '指掌乾坤,十指之间演绎千年悲欢。',
    history: '福建木偶戏以泉州提线木偶最为著名,起源于汉代,至唐代已具雏形。宋元时期,泉州成为"东方第一大港",木偶戏随商旅传播海外,被誉为"中国木偶艺术的活化石"。',
    value: '泉州提线木偶于 2012 年入选联合国教科文组织非物质文化遗产优秀实践名册,展现了闽南文化的独特魅力。',
    features: '木偶高约 2.5 尺,头部彩绘精致;提线多达 16-30 余条,操纵难度极高;演出剧目丰富,涵盖神话、历史、世俗生活;配以南音,极具地域特色。',
    process: [
      { step: '偶头雕刻', desc: '用樟木或楠木雕刻头部,彩绘五官须发。' },
      { step: '木偶装配', desc: '装配躯干四肢,安装操控线。' },
      { step: '提线训练', desc: '练习单手同时操控 16-30 条丝线。' },
      { step: '剧目排演', desc: '排演传统剧目,如《闹元宵》《驯猴》。' },
      { step: '配乐协作', desc: '与南音乐队配合,现场演出。' }
    ],
    gallery: [
      img('heritage-09.svg'),
      img('heritage-03.svg'),
      img('heritage-07.svg')
    ],
    inheritorId: 'i05',
    recommendIds: ['h003', 'h007', 'h008'],
    views: 6789,
    favorites: 512
  },
  {
    id: 'h010',
    name: '陕西剪纸',
    englishName: 'Shaanxi Paper-Cutting',
    category: '传统美术',
    region: '陕西',
    city: '延安',
    level: '国家级',
    cover: img('heritage-10.svg'),
    banner: img('heritage-banner.svg'),
    summary: '黄土镂红,一剪一刻都是关中人的生命礼赞。',
    history: '陕西剪纸历史悠久,可追溯至汉代。在陕北,几乎每个妇女都会剪纸。它既是装饰,也是民俗的载体,常用于婚嫁、节庆、丧葬等场合。',
    value: '陕西剪纸被誉为"活文物",保留了最古老的剪纸形态。其造型朴拙、想象力奇崛,反映了黄土高原人民的生命观与宇宙观。',
    features: '造型简洁有力,多采用对称剪法;题材广泛,包括鱼、蛙、蛇、虎等图腾纹样;色彩以红、绿、黄为主;风格粗犷,充满原始生命力。',
    process: [
      { step: '构思画稿', desc: '艺人胸有成稿,无需起底。' },
      { step: '折纸剪制', desc: '将色纸折叠数次,一剪成形。' },
      { step: '细部修整', desc: '用小剪细刻纹理,使图案层次分明。' },
      { step: '装裱成型', desc: '衬以白纸或彩纸,装裱成单幅或册页。' }
    ],
    gallery: [
      img('heritage-10.svg'),
      img('heritage-05.svg'),
      img('heritage-16.svg')
    ],
    inheritorId: 'i02',
    recommendIds: ['h005', 'h008', 'h001'],
    views: 4567,
    favorites: 298
  },
  {
    id: 'h011',
    name: '云南扎染',
    englishName: 'Yunnan Tie-Dye',
    category: '传统技艺',
    region: '云南',
    city: '大理',
    level: '国家级',
    cover: img('heritage-11.svg'),
    banner: img('heritage-banner.svg'),
    summary: '青花蓝韵,白族村寨里染出的千年蓝白梦。',
    history: '云南大理白族扎染起源于东晋时期,工艺成熟于唐代。在白族聚居的周城村,几乎家家户户都会扎染。所用染料为板蓝根等天然植物,色泽青里带翠。',
    value: '扎染是白族文化的代表,体现着人与自然和谐相处的智慧。2008 年入选国家级非物质文化遗产名录。',
    features: '以板蓝根为原料,纯天然染色;通过缝扎、夹缬、折叠等手法创造图案;以蓝白为主色,呈现独特的"冰裂纹""蝴蝶纹"等。',
    process: [
      { step: '设计图案', desc: '在白布上描绘或构思纹样。' },
      { step: '缝扎', desc: '用针线沿图案缝扎,拉紧形成皱褶。' },
      { step: '浸染', desc: '将扎好的布料浸入板蓝根染缸。' },
      { step: '氧化晾晒', desc: '取出晾晒,与空气接触氧化变色。' },
      { step: '拆线成品', desc: '拆去缝线,呈现蓝白图案。' }
    ],
    gallery: [
      img('heritage-11.svg'),
      img('heritage-01.svg'),
      img('heritage-15.svg')
    ],
    inheritorId: 'i04',
    recommendIds: ['h001', 'h010', 'h012'],
    views: 5678,
    favorites: 423
  },
  {
    id: 'h012',
    name: '龙泉青瓷',
    englishName: 'Longquan Celadon',
    category: '传统技艺',
    region: '浙江',
    city: '龙泉',
    level: '世界级',
    cover: img('heritage-12.svg'),
    banner: img('heritage-banner.svg'),
    summary: '青瓷如玉,雨过天青云破处,这般颜色做将来。',
    history: '龙泉青瓷始于三国两晋,盛于宋元,以"粉青、梅子青"釉色闻名于世。宋元时期大量外销,海上丝绸之路留下"雪拉同"的美名。',
    value: '2009 年,龙泉青瓷传统烧制技艺入选联合国教科文组织人类非物质文化遗产代表作名录,是中国陶瓷文化的杰出代表。',
    features: '釉色青翠,釉层厚如堆脂;采用石灰碱釉,多次施釉;哥窑、弟窑各有特色;紫口铁足,釉面开片如冰裂。',
    process: [
      { step: '选矿', desc: '精选瓷土与紫金土。' },
      { step: '成型', desc: '拉坯、利坯、修坯,塑成器形。' },
      { step: '素烧', desc: '将生坯素烧定型。' },
      { step: '施釉', desc: '多次浸釉,形成厚釉层。' },
      { step: '烧窑', desc: '高温 1300 度还原焰烧制。' }
    ],
    gallery: [
      img('heritage-12.svg'),
      img('h-real-01.jpg'),
      img('h-real-02.jpg'),
      img('heritage-15.svg')
    ],
    inheritorId: 'i05',
    recommendIds: ['h002', 'h006', 'h011'],
    views: 7234,
    favorites: 598
  },
  {
    id: 'h013',
    name: '中国书法',
    englishName: 'Chinese Calligraphy',
    category: '传统美术',
    region: '北京',
    city: '北京',
    level: '世界级',
    cover: img('heritage-14.svg'),
    banner: img('heritage-banner.svg'),
    summary: '笔墨纸砚,方寸之间写尽千年文人风骨。',
    history: '中国书法起源于甲骨文,历经金文、篆书、隶书、楷书、行书、草书等演变,已有三千余年历史。它不仅是文字记录方式,更是中华文明的核心艺术形式。',
    value: '2009 年,中国书法被联合国教科文组织列入人类非物质文化遗产代表作名录。它是中国文化的精神图腾,体现了中华民族的审美追求与人格理想。',
    features: '讲究笔墨纸砚"文房四宝";重视结构、章法、笔意、气韵;字体演变承载历史;历代名家名作成为中华文化瑰宝。',
    process: [
      { step: '选墨研磨', desc: '清水入砚,慢磨出墨,浓淡适中。' },
      { step: '铺纸镇压', desc: '将宣纸铺平,以镇纸压稳。' },
      { step: '凝神运笔', desc: '指实掌虚,腕平心正,意在笔先。' },
      { step: '题款钤印', desc: '落款处署名,末尾盖印章。' }
    ],
    gallery: [
      img('heritage-14.svg'),
      img('heritage-16.svg'),
      img('heritage-02.svg')
    ],
    inheritorId: 'i06',
    recommendIds: ['h015', 'h005', 'h010'],
    views: 9876,
    favorites: 845
  },
  {
    id: 'h014',
    name: '中国茶艺',
    englishName: 'Chinese Tea Art',
    category: '传统技艺',
    region: '浙江',
    city: '杭州',
    level: '国家级',
    cover: img('heritage-15.svg'),
    banner: img('heritage-banner.svg'),
    summary: '茶禅一味,一杯清茗中品味东方生活美学。',
    history: '中国茶艺起源于神农时代,兴盛于唐宋。"茶圣"陆羽撰《茶经》三卷,奠定中国茶文化的基础。宋代点茶、明清瀹泡,代代演变,形成丰富的茶艺流派。',
    value: '茶艺凝聚着中华文化的精神内核——清、和、静、雅。它超越了简单的饮品,成为连接天人的哲学实践。',
    features: '强调"色、香、味、形、器、境"六美合一;讲究水温、茶量、浸泡时间;流派众多,包括功夫茶、文士茶、禅茶等。',
    process: [
      { step: '备器', desc: '准备茶壶、茶杯、公道杯等茶器。' },
      { step: '赏茶', desc: '请客欣赏茶叶外形、色泽。' },
      { step: '温杯', desc: '沸水淋杯,提高茶器温度。' },
      { step: '冲泡', desc: '高冲低斟,凤凰三点头。' },
      { step: '奉茶', desc: '双手奉茶,敬客品饮。' }
    ],
    gallery: [
      img('heritage-15.svg'),
      img('h-real-03.jpg'),
      img('heritage-13.svg')
    ],
    inheritorId: 'i03',
    recommendIds: ['h012', 'h013', 'h002'],
    views: 8456,
    favorites: 712
  },
  {
    id: 'h015',
    name: '中国篆刻',
    englishName: 'Chinese Seal Engraving',
    category: '传统美术',
    region: '浙江',
    city: '杭州',
    level: '国家级',
    cover: img('heritage-16.svg'),
    banner: img('heritage-banner.svg'),
    summary: '方寸之间,以刀代笔刻出千年金石韵。',
    history: '篆刻起源于商代,成熟于秦汉,兴盛于明清。明清流派纷呈,文彭、何震、丁敬、邓石如等大家辈出,形成"篆刻学"专门艺术。',
    value: '2009 年,中国篆刻被联合国教科文组织列入人类非物质文化遗产代表作名录。它将书法、章法、刀法三者完美结合,被誉为"方寸之间的艺术"。',
    features: '以石材为主要载体,辅以刻刀;强调书法意趣与刀法韵味;讲究篆法、章法、刀法"三法合一";每方印都是独特艺术品。',
    process: [
      { step: '选石', desc: '精选青田石、寿山石、昌化石等印材。' },
      { step: '设计印稿', desc: '根据印文内容,设计篆法与布局。' },
      { step: '反书上石', desc: '将印稿反向描于印面。' },
      { step: '运刀镌刻', desc: '以冲刀或切刀法刻出线条。' },
      { step: '拓款装裱', desc: '拓边款文字,装入印匣。' }
    ],
    gallery: [
      img('heritage-16.svg'),
      img('heritage-14.svg'),
      img('heritage-02.svg')
    ],
    inheritorId: 'i06',
    recommendIds: ['h013', 'h005', 'h001'],
    views: 4523,
    favorites: 367
  }
]

// 工具:根据 ID 查项目
export function findHeritageById(id) {
  return HERITAGE_LIST.find(h => h.id === id)
}

// 工具:根据 ID 查相关推荐
export function getRecommendHeritage(ids, limit = 3) {
  return HERITAGE_LIST.filter(h => ids.includes(h.id)).slice(0, limit)
}