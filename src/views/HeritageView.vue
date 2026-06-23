<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import HeritageCard from '@/components/HeritageCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import { HERITAGE_LIST } from '@/data/heritage'
import { CATEGORY_KEYS } from '@/data/categories'
import { REGION_KEYS } from '@/data/regions'

const route = useRoute()
const router = useRouter()

// ---------- 筛选条件 ----------
const keyword = ref('')
const activeCategory = ref('全部')
const activeRegion = ref('全部')
const activeLevel = ref('全部')
const sortBy = ref('default')

const categories = ['全部', ...CATEGORY_KEYS.slice(0, 6)]   // 列表页只展示 6 类(美术/技艺/音乐/戏剧/民俗/医药)
const regions = ['全部', ...REGION_KEYS]
const levels = ['全部', '世界级', '国家级', '省级']
const sorts = [
  { value: 'default', label: '综合排序' },
  { value: 'views', label: '浏览最多' },
  { value: 'favorites', label: '收藏最多' }
]

// 从 URL query 初始化(支持分类跳转)
onMounted(() => {
  if (route.query.category) {
    activeCategory.value = route.query.category
  }
  if (route.query.keyword) {
    keyword.value = route.query.keyword
  }
})

// ---------- 过滤逻辑 ----------
const filtered = computed(() => {
  let list = [...HERITAGE_LIST]

  if (keyword.value.trim()) {
    const kw = keyword.value.trim().toLowerCase()
    list = list.filter(h =>
      h.name.toLowerCase().includes(kw) ||
      h.englishName.toLowerCase().includes(kw) ||
      h.summary.toLowerCase().includes(kw) ||
      h.region.includes(kw) ||
      h.city.includes(kw)
    )
  }

  if (activeCategory.value !== '全部') {
    list = list.filter(h => h.category === activeCategory.value)
  }
  if (activeRegion.value !== '全部') {
    list = list.filter(h => h.region === activeRegion.value)
  }
  if (activeLevel.value !== '全部') {
    list = list.filter(h => h.level === activeLevel.value)
  }

  if (sortBy.value === 'views') {
    list.sort((a, b) => b.views - a.views)
  } else if (sortBy.value === 'favorites') {
    list.sort((a, b) => b.favorites - a.favorites)
  }

  return list
})

// ---------- 分页 ----------
const currentPage = ref(1)
const pageSize = 9

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const pagedList = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

// 筛选/搜索变化 → 回第 1 页
watch([keyword, activeCategory, activeRegion, activeLevel, sortBy], () => {
  currentPage.value = 1
})

function resetAll() {
  keyword.value = ''
  activeCategory.value = '全部'
  activeRegion.value = '全部'
  activeLevel.value = '全部'
  sortBy.value = 'default'
}
</script>

<template>
  <div class="heritage-page">
    <!-- ============= Banner ============= -->
    <section class="page-banner">
      <img src="/images/banner/heritage-banner.svg" alt="" class="banner-bg" />
      <div class="banner-mask"></div>
      <div class="container banner-inner">
        <div class="banner-mark">非遗宝库</div>
        <h1 class="cn-title">一座永不落幕的数字展馆</h1>
        <p>共收录 <strong>{{ HERITAGE_LIST.length }}</strong> 项代表性非遗,涵盖美术、技艺、音乐、戏剧、民俗、医药六大类</p>
        <div class="banner-decor"><i></i><i></i><i></i></div>
      </div>
    </section>

    <!-- ============= 筛选区 ============= -->
    <section class="filter-section">
      <div class="container">
        <!-- 搜索 -->
        <div class="search-row">
          <div class="search-input">
            <el-icon class="search-icon"><i-ep-search /></el-icon>
            <input
              v-model="keyword"
              type="text"
              placeholder="搜索非遗项目、地区、关键词…"
            />
            <button v-if="keyword" class="clear-btn" @click="keyword = ''">
              <el-icon><i-ep-close /></el-icon>
            </button>
          </div>
          <div class="sort-select">
            <span class="sort-label">排序</span>
            <el-select v-model="sortBy" placeholder="综合排序" size="default">
              <el-option
                v-for="s in sorts"
                :key="s.value"
                :label="s.label"
                :value="s.value"
              />
            </el-select>
          </div>
        </div>

        <!-- 筛选器 -->
        <div class="filter-rows">
          <div class="filter-row">
            <span class="filter-label">分类</span>
            <div class="filter-tags">
              <span
                v-for="c in categories"
                :key="c"
                class="filter-tag"
                :class="{ active: activeCategory === c }"
                @click="activeCategory = c"
              >{{ c }}</span>
            </div>
          </div>
          <div class="filter-row">
            <span class="filter-label">地区</span>
            <div class="filter-tags">
              <span
                v-for="r in regions"
                :key="r"
                class="filter-tag"
                :class="{ active: activeRegion === r }"
                @click="activeRegion = r"
              >{{ r }}</span>
            </div>
          </div>
          <div class="filter-row">
            <span class="filter-label">级别</span>
            <div class="filter-tags">
              <span
                v-for="l in levels"
                :key="l"
                class="filter-tag"
                :class="{ active: activeLevel === l }"
                @click="activeLevel = l"
              >{{ l }}</span>
            </div>
          </div>
        </div>

        <!-- 结果条 -->
        <div class="result-bar">
          <span class="result-text">
            共找到 <strong>{{ filtered.length }}</strong> 项非遗
            <span v-if="keyword" class="result-keyword">关键词:「{{ keyword }}」</span>
          </span>
          <button class="reset-btn" @click="resetAll" v-if="keyword || activeCategory !== '全部' || activeRegion !== '全部' || activeLevel !== '全部'">
            <el-icon><i-ep-refresh-right /></el-icon>
            重置筛选
          </button>
        </div>
      </div>
    </section>

    <!-- ============= 列表 ============= -->
    <section class="list-section">
      <div class="container">
        <template v-if="pagedList.length">
          <div class="heritage-grid">
            <HeritageCard
              v-for="item in pagedList"
              :key="item.id"
              :item="item"
            />
          </div>

          <!-- 分页 -->
          <div class="pagination" v-if="totalPages > 1">
            <el-pagination
              v-model:current-page="currentPage"
              :total="filtered.length"
              :page-size="pageSize"
              background
              layout="prev, pager, next, jumper, ->, total"
              :pager-count="7"
            />
          </div>
        </template>

        <EmptyState
          v-else
          text="未寻到相关非遗"
          hint="试着调整关键词或筛选条件,看看有没有其他惊喜"
        >
          <button class="btn btn-primary" style="margin-top: 20px" @click="resetAll">重置筛选</button>
        </EmptyState>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

/* ============= Banner ============= */
.page-banner {
  position: relative;
  height: 360px;
  margin-top: $header-h;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
}

.banner-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.banner-mask {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(43,41,38,0.65), rgba(166,64,54,0.4));
  z-index: 1;
}

.banner-inner {
  position: relative;
  z-index: 2;
}

.banner-mark {
  display: inline-block;
  padding: 6px 20px;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.4);
  border-radius: $radius-pill;
  font-size: 13px;
  letter-spacing: 0.3em;
  color: $color-gold;
  margin-bottom: 18px;
  backdrop-filter: blur(8px);
}

.banner-inner h1 {
  font-size: 44px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
  text-shadow: 0 4px 16px rgba(0,0,0,0.3);
  @media (max-width: 768px) { font-size: 30px; }
}

.banner-inner p {
  font-size: 15px;
  color: rgba(255,255,255,0.9);
  letter-spacing: 0.05em;
  strong { color: $color-gold; font-family: $font-cn; font-size: 22px; margin: 0 4px; }
}

.banner-decor {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 18px;
  i {
    width: 6px; height: 6px;
    background: $color-gold;
    transform: rotate(45deg);
    display: inline-block;
    opacity: 0.7;
  }
  i:nth-child(2) { width: 10px; height: 10px; opacity: 1; }
}

/* ============= Filter ============= */
.filter-section {
  background: $color-paper;
  border-bottom: 1px solid $color-line;
  padding: 28px 0 24px;
  position: sticky;
  top: $header-h;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(43,41,38,0.04);
}

.search-row {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.search-input {
  flex: 1;
  min-width: 280px;
  display: flex;
  align-items: center;
  background: $color-bg;
  border: 1px solid $color-line-2;
  border-radius: $radius-pill;
  padding: 0 18px;
  height: 44px;
  transition: all 0.3s $ease-soft;

  &:focus-within {
    border-color: $color-vermilion;
    box-shadow: 0 0 0 3px rgba(166, 64, 54, 0.08);
  }

  .search-icon {
    color: $color-text-mute;
    margin-right: 8px;
  }
  input {
    flex: 1;
    border: 0;
    background: transparent;
    height: 100%;
    font-size: 14px;
    letter-spacing: 0.05em;
    &::placeholder { color: $color-text-mute; }
  }
  .clear-btn {
    color: $color-text-mute;
    cursor: pointer;
    padding: 4px;
    &:hover { color: $color-vermilion; }
  }
}

.sort-select {
  display: flex;
  align-items: center;
  gap: 10px;

  .sort-label {
    font-size: 13px;
    color: $color-text-soft;
    letter-spacing: 0.05em;
  }
}

.filter-rows {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filter-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.filter-label {
  font-size: 14px;
  color: $color-text-soft;
  letter-spacing: 0.1em;
  padding-top: 6px;
  flex-shrink: 0;
  width: 56px;
}

.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  background: $color-bg;
  border: 1px solid $color-line;
  border-radius: $radius-pill;
  color: $color-text-soft;
  font-size: 13px;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s $ease-soft;

  &:hover {
    color: $color-vermilion;
    border-color: $color-vermilion;
  }

  &.active {
    background: $color-vermilion;
    color: #fff;
    border-color: $color-vermilion;
    box-shadow: 0 2px 8px rgba(166, 64, 54, 0.25);
  }
}

.result-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px dashed $color-line;
  flex-wrap: wrap;
  gap: 8px;

  .result-text {
    font-size: 14px;
    color: $color-text-soft;
    letter-spacing: 0.05em;
    strong {
      font-family: $font-cn;
      color: $color-vermilion;
      font-size: 18px;
      margin: 0 4px;
    }
    .result-keyword {
      margin-left: 12px;
      padding: 2px 10px;
      background: rgba(166,64,54,0.08);
      color: $color-vermilion;
      border-radius: $radius-pill;
      font-size: 12px;
    }
  }

  .reset-btn {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: $color-text-soft;
    padding: 4px 12px;
    border-radius: $radius-md;
    cursor: pointer;
    transition: all 0.3s;
    &:hover {
      color: $color-vermilion;
      background: rgba(166, 64, 54, 0.06);
    }
  }
}

/* ============= List ============= */
.list-section {
  padding: 48px 0 80px;
}

.heritage-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  @media (max-width: 880px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 580px) { grid-template-columns: 1fr; }
}

.pagination {
  margin-top: 56px;
  display: flex;
  justify-content: center;
}
</style>