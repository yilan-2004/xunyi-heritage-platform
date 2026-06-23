<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

import SectionTitle from '@/components/SectionTitle.vue'
import HeritageCard from '@/components/HeritageCard.vue'
import PersonCard from '@/components/PersonCard.vue'
import { HERITAGE_LIST } from '@/data/heritage'
import { INHERITORS } from '@/data/inheritors'
import { CATEGORIES } from '@/data/categories'

const router = useRouter()

const heroSlides = [
  { img: '/images/banner/banner-02.jpg', title: '故宫太和殿', subtitle: '紫禁城 · 中国古建之巅' },
  { img: '/images/banner/banner-01.jpg', title: '蓝白晕染', subtitle: '流体艺术 · 留白之美' },
  { img: '/images/banner/heritage-banner.svg', title: '非遗 · 数字档案', subtitle: '记录每一项古老技艺' },
  { img: '/images/banner/banner-04.jpg', title: '蓝白晕染', subtitle: '静谧 · 灵动' }
]

const stats = [
  { key: 'projects', label: '收录非遗项目', value: 128, suffix: '项' },
  { key: 'inheritors', label: '非遗传承人', value: 56, suffix: '位' },
  { key: 'regions', label: '覆盖地区', value: 18, suffix: '个' },
  { key: 'events', label: '文化活动', value: 36, suffix: '场' }
]

const statValues = ref(stats.map(() => 0))
const statsInView = ref(false)
let rafId = null

function animateStats() {
  if (!statsInView.value) return
  const duration = 1800
  const start = performance.now()
  const targets = stats.map(s => s.value)
  const easeOut = (t) => 1 - Math.pow(1 - t, 3)

  function frame(now) {
    const elapsed = now - start
    const t = Math.min(elapsed / duration, 1)
    const eased = easeOut(t)
    statValues.value = targets.map(v => Math.floor(v * eased))
    if (t < 1) {
      rafId = requestAnimationFrame(frame)
    } else {
      statValues.value = [...targets]
    }
  }
  rafId = requestAnimationFrame(frame)
}

let io = null
const statsRef = ref(null)

onMounted(() => {
  io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.target === statsRef.value && e.isIntersecting) {
        statsInView.value = true
        animateStats()
        io.unobserve(statsRef.value)
      }
    })
  }, { threshold: 0.3 })
  if (statsRef.value) io.observe(statsRef.value)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (io) io.disconnect()
})

// 精选非遗(按 views 排序取前 6)
const featured = [...HERITAGE_LIST].sort((a, b) => b.views - a.views).slice(0, 6)

// 地域非遗(按地区分组,各取一个代表)
const regionRecommends = []
const regionMap = {}
HERITAGE_LIST.forEach(h => {
  if (!regionMap[h.region]) {
    regionMap[h.region] = h
    regionRecommends.push(h)
  }
})

// 代表传承人(取前 6)
const featuredPersons = INHERITORS.slice(0, 6)

function goHeritage(category = null) {
  if (category) {
    router.push({ path: '/heritage', query: { category } })
  } else {
    router.push('/heritage')
  }
}

function goPersonDetail(p) {
  router.push({ path: '/inheritance', query: { person: p.id } })
}
</script>

<template>
  <div class="home">
    <!-- ============= Hero ============= -->
    <section class="hero">
      <Swiper
        class="hero-swiper"
        :modules="[Autoplay, EffectFade, Pagination]"
        :slides-per-view="1"
        :loop="true"
        effect="fade"
        :autoplay="{ delay: 5000, disableOnInteraction: false }"
        :pagination="{ clickable: true }"
      >
        <SwiperSlide v-for="(s, i) in heroSlides" :key="i">
          <div class="hero-slide">
            <img :src="s.img" :alt="s.title" />
            <div class="hero-mask"></div>
          </div>
        </SwiperSlide>
      </Swiper>

      <div class="hero-overlay">
        <div class="container hero-inner">
          <div class="hero-mark">寻 · 遗</div>
          <h1 class="hero-title cn-title">寻千年遗韵<br />见匠心传承</h1>
          <p class="hero-sub">让非物质文化遗产在数字时代焕发新的生命力</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" @click="goHeritage()">
              探索非遗 <el-icon style="margin-left:6px"><i-ep-right /></el-icon>
            </button>
            <button class="btn btn-ghost btn-lg btn-ghost-light" @click="router.push('/inheritance')">
              走近传承人
            </button>
          </div>
          <div class="hero-decor">
            <i></i><i></i><i></i>
          </div>
        </div>
      </div>
    </section>

    <!-- ============= 分类入口 ============= -->
    <section class="section categories-section">
      <div class="container">
        <SectionTitle
          en-title="CATEGORIES"
          title="非遗分类"
          subtitle="八大类别 · 涵盖中华文化的方方面面"
        />
        <div class="categories-grid">
          <div
            v-for="(c, i) in CATEGORIES"
            :key="c.key"
            class="category-card"
            @click="goHeritage(c.key)"
            :style="{ '--c-color': c.color, '--c-delay': (i * 60) + 'ms' }"
          >
            <div class="cat-circle">
              <span class="cat-char">{{ c.key[2] }}</span>
            </div>
            <div class="cat-name">{{ c.key }}</div>
            <div class="cat-desc">{{ c.desc }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============= 精选非遗 ============= -->
    <section class="section featured-section">
      <div class="container">
        <SectionTitle
          en-title="FEATURED"
          title="精选非遗"
          subtitle="最受关注的非遗项目 · 一眼千年"
        >
          <template #extra>
            <button class="more-link" @click="goHeritage()">
              查看全部 <el-icon><i-ep-right /></el-icon>
            </button>
          </template>
        </SectionTitle>

        <div class="featured-grid">
          <HeritageCard
            v-for="item in featured"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
    </section>

    <!-- ============= 地域推荐 ============= -->
    <section class="section region-section">
      <div class="container">
        <SectionTitle
          en-title="REGIONAL"
          title="地域非遗推荐"
          subtitle="八省一脉 · 共续中华文脉"
        />
        <div class="region-grid">
          <div
            v-for="(h, i) in regionRecommends"
            :key="h.id"
            class="region-card paper-card"
            @click="router.push(`/heritage/${h.id}`)"
            :style="{ '--c-delay': (i * 60) + 'ms' }"
          >
            <div class="region-cover media-zoom">
              <img :src="h.cover" :alt="h.name" loading="lazy" />
            </div>
            <div class="region-info">
              <div class="region-name">
                <span class="dot"></span>
                {{ h.region }}
              </div>
              <div class="region-project">{{ h.name }}</div>
              <div class="region-tag tag tag-vermilion">{{ h.level }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============= 传承人 ============= -->
    <section class="section persons-section">
      <div class="container">
        <SectionTitle
          en-title="INHERITORS"
          title="代表性传承人"
          subtitle="以匠心 · 致岁月"
        />
        <div class="persons-grid">
          <PersonCard
            v-for="p in featuredPersons"
            :key="p.id"
            :person="p"
            @view="goPersonDetail"
          />
        </div>
      </div>
    </section>

    <!-- ============= 数据统计 ============= -->
    <section ref="statsRef" class="stats-section">
      <div class="container stats-inner">
        <div class="stats-decor">
          <i></i><i></i><i></i>
        </div>
        <div class="stats-title cn-title">平台数据</div>
        <p class="stats-subtitle">PLATFORM · AT A GLANCE</p>
        <div class="stats-grid">
          <div v-for="(s, i) in stats" :key="s.key" class="stat-item" :style="{ '--c-delay': (i * 100) + 'ms' }">
            <div class="stat-value">
              <span class="num">{{ statValues[i] }}</span>
              <span class="suffix">{{ s.suffix }}</span>
            </div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============= 宣传段落 ============= -->
    <section class="section promo-section">
      <div class="container">
        <div class="promo-card">
          <div class="promo-left">
            <div class="promo-seal">
              <span>护</span>
            </div>
          </div>
          <div class="promo-right">
            <h3 class="cn-title">非遗保护 · 我们在行动</h3>
            <p>
              每一项非遗,都是中华民族千百年来生活的记忆;每一位传承人,
              都守护着一段不可复制的技艺与故事。寻遗以数字之名,
              为非遗建立<em>可记录、可检索、可收藏、可分享</em>的档案,
              让传统文化在当代生活中继续呼吸。
            </p>
            <p>
              平台<strong>不收门票、不设门槛</strong>,免费向公众开放浏览与收藏;
              每月推出线下<strong>手作体验、市集、讲座</strong>等公益活动,
              欢迎每一位热爱传统文化的你,与寻遗一同守护中华文脉。
            </p>
            <div class="promo-actions">
              <button class="btn btn-primary" @click="router.push('/heritage')">浏览非遗</button>
              <button class="btn btn-ghost" @click="router.push('/inheritance')">参加活动</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

/* ============= Hero ============= */
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 640px;
  overflow: hidden;
  background: #2B2926;
}
.hero-swiper {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.hero-slide {
  position: relative;
  width: 100%;
  height: 100%;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: brightness(0.65) saturate(0.9);
  }
}
.hero-mask {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(43,41,38,0.2) 0%, rgba(43,41,38,0.5) 100%),
    radial-gradient(circle at 30% 50%, rgba(166,64,54,0.18), transparent 60%);
}

.hero-overlay {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  align-items: center;
}

.hero-inner {
  text-align: center;
  color: #fff;
}

.hero-mark {
  display: inline-block;
  margin-bottom: 32px;
  padding: 8px 24px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.4);
  border-radius: $radius-pill;
  font-family: $font-deco;
  font-size: 16px;
  letter-spacing: 0.5em;
  color: $color-gold;
  backdrop-filter: blur(6px);
}

.hero-title {
  font-size: 72px;
  font-weight: 600;
  letter-spacing: 0.18em;
  line-height: 1.3;
  margin-bottom: 28px;
  text-shadow: 0 4px 24px rgba(0,0,0,0.4);
  @media (max-width: 768px) { font-size: 40px; }
}

.hero-sub {
  font-size: 18px;
  color: rgba(255,255,255,0.85);
  letter-spacing: 0.2em;
  margin-bottom: 48px;
  @media (max-width: 768px) { font-size: 14px; }
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 64px;
}

.btn-ghost-light {
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.4);
  color: #fff;
  &:hover {
    background: rgba(255,255,255,0.2);
    color: #fff;
    border-color: #fff;
  }
}

.hero-decor {
  display: flex;
  justify-content: center;
  gap: 16px;
  i {
    width: 6px; height: 6px;
    background: $color-gold;
    transform: rotate(45deg);
    display: inline-block;
    opacity: 0.7;
    &:nth-child(2) { width: 10px; height: 10px; opacity: 1; }
  }
}

:deep(.swiper-pagination-bullet) {
  background: rgba(255,255,255,0.5) !important;
  width: 28px;
  height: 2px;
  border-radius: 0;
  &.swiper-pagination-bullet-active {
    background: $color-vermilion !important;
    width: 40px;
  }
}

/* ============= Categories ============= */
.categories-section {
  background: linear-gradient(180deg, $color-bg 0%, $color-bg-soft 100%);
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  @media (max-width: 880px) { grid-template-columns: repeat(2, 1fr); }
}

.category-card {
  text-align: center;
  padding: 36px 20px;
  background: $color-paper;
  border: 1px solid $color-line;
  border-radius: $radius-lg;
  cursor: pointer;
  transition: all 0.4s $ease-soft;
  animation: fade-up 0.6s $ease-soft both;
  animation-delay: var(--c-delay, 0ms);

  &:hover {
    transform: translateY(-6px);
    border-color: var(--c-color);
    box-shadow: 0 12px 32px rgba(43, 41, 38, 0.1);
    .cat-circle {
      transform: scale(1.06) rotate(3deg);
      box-shadow: 0 8px 20px rgba(0,0,0,0.12);
    }
    .cat-name { color: var(--c-color); }
  }
}

.cat-circle {
  width: 80px; height: 80px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: var(--c-color);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s $ease-soft;
  box-shadow: 0 4px 12px rgba(43, 41, 38, 0.1);
  position: relative;
  &::before {
    content: '';
    position: absolute;
    inset: 4px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.4);
  }
}

.cat-char {
  font-family: $font-deco;
  font-size: 36px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0;
}

.cat-name {
  font-size: 18px;
  font-weight: 600;
  color: $color-text;
  letter-spacing: 0.1em;
  margin-bottom: 6px;
  transition: color 0.3s;
}

.cat-desc {
  font-size: 12px;
  color: $color-text-mute;
  letter-spacing: 0.05em;
  line-height: 1.7;
}

/* ============= Featured ============= */
.featured-section {
  background: $color-bg;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  @media (max-width: 880px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 580px) { grid-template-columns: 1fr; }
}

.more-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: $color-vermilion;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: gap 0.3s;
  &:hover { gap: 8px; }
}

/* ============= Region ============= */
.region-section {
  background: linear-gradient(180deg, $color-bg 0%, $color-bg-soft 100%);
}

.region-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  @media (max-width: 880px) { grid-template-columns: repeat(2, 1fr); }
}

.region-card {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  animation: fade-up 0.6s $ease-soft both;
  animation-delay: var(--c-delay, 0ms);
}

.region-cover {
  width: 100%;
  aspect-ratio: 16 / 10;
  background: $color-bg-soft;
  img {
    width: 100%; height: 100%;
    object-fit: cover;
  }
}

.region-info {
  padding: 14px 16px 18px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.region-name {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: $color-text;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  .dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: $color-vermilion;
  }
}

.region-project {
  font-size: 13px;
  color: $color-text-soft;
  margin-bottom: 10px;
  flex: 1;
}

.region-tag {
  align-self: flex-start;
}

/* ============= Persons ============= */
.persons-section {
  background: $color-bg;
}

.persons-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  @media (max-width: 880px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 580px) { grid-template-columns: 1fr; }
}

/* ============= Stats ============= */
.stats-section {
  position: relative;
  background:
    linear-gradient(135deg, rgba(166, 64, 54, 0.95), rgba(166, 64, 54, 0.85)),
    url('/images/banner/heritage-banner.svg') center/cover;
  color: #fff;
  padding: 80px 0;
  overflow: hidden;
}

.stats-inner {
  position: relative;
  text-align: center;
}

.stats-decor {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-bottom: 16px;
  i {
    width: 8px; height: 8px;
    background: $color-gold;
    transform: rotate(45deg);
    display: inline-block;
  }
}

.stats-title {
  font-size: 38px;
  letter-spacing: 0.3em;
  margin-bottom: 8px;
  @media (max-width: 768px) { font-size: 26px; }
}

.stats-subtitle {
  font-family: serif;
  color: $color-gold;
  letter-spacing: 0.4em;
  font-size: 13px;
  margin-bottom: 56px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  @media (max-width: 880px) { grid-template-columns: repeat(2, 1fr); gap: 40px; }
}

.stat-item {
  text-align: center;
  animation: fade-up 0.6s $ease-soft both;
  animation-delay: var(--c-delay, 0ms);
}

.stat-value {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
  margin-bottom: 8px;

  .num {
    font-family: $font-cn;
    font-size: 64px;
    font-weight: 700;
    color: #fff;
    line-height: 1;
    letter-spacing: 0;
    text-shadow: 0 4px 12px rgba(0,0,0,0.2);
    @media (max-width: 768px) { font-size: 44px; }
  }
  .suffix {
    font-size: 22px;
    color: $color-gold;
    letter-spacing: 0.05em;
  }
}

.stat-label {
  font-size: 14px;
  color: rgba(255,255,255,0.85);
  letter-spacing: 0.15em;
}

/* ============= Promo ============= */
.promo-section {
  background: $color-bg;
}

.promo-card {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 40px;
  align-items: center;
  background: $color-paper;
  border: 1px solid $color-line;
  border-radius: $radius-lg;
  padding: 56px;
  box-shadow: $shadow-md;
  position: relative;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 36px 24px;
    gap: 24px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 16px; left: 16px;
    right: 16px; bottom: 16px;
    border: 1px solid $color-gold-2;
    border-radius: $radius-md;
    opacity: 0.4;
    pointer-events: none;
  }
}

.promo-left {
  display: flex;
  justify-content: center;
  @media (max-width: 768px) { display: none; }
}

.promo-seal {
  width: 140px; height: 140px;
  border-radius: 8px;
  background: $color-vermilion;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: $font-deco;
  font-size: 80px;
  font-weight: 700;
  letter-spacing: 0;
  box-shadow: 0 8px 20px rgba(166, 64, 54, 0.3);
  transform: rotate(-4deg);
}

.promo-right {
  h3 {
    font-size: 28px;
    color: $color-text;
    letter-spacing: 0.15em;
    margin-bottom: 18px;
    &::after {
      content: '';
      display: block;
      width: 50px; height: 2px;
      background: $color-vermilion;
      margin-top: 12px;
    }
  }
  p {
    font-size: 14px;
    line-height: 2;
    color: $color-text-soft;
    margin-bottom: 14px;
    em { color: $color-vermilion; font-style: normal; font-weight: 600; }
    strong { color: $color-vermilion; font-weight: 600; }
  }
}

.promo-actions {
  display: flex;
  gap: 14px;
  margin-top: 28px;
  flex-wrap: wrap;
}
</style>