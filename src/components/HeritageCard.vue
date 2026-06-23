<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useFavoriteStore } from '@/stores/favorite'

const props = defineProps({
  item: { type: Object, required: true }
})

const router = useRouter()
const favStore = useFavoriteStore()

const levelClass = computed(() => {
  return {
    '世界级': 'tag-vermilion',
    '国家级': 'tag-vermilion',
    '省级': 'tag-gold'
  }[props.item.level] || 'tag-indigo'
})

function goDetail() {
  router.push(`/heritage/${props.item.id}`)
}

function toggleFav(e) {
  e.stopPropagation()
  const added = favStore.toggleFavorite(props.item.id)
  ElMessage({
    message: added ? `已收藏「${props.item.name}」` : `已取消收藏`,
    type: added ? 'success' : 'info',
    duration: 1500,
    offset: 80
  })
}
</script>

<template>
  <div class="heritage-card paper-card" @click="goDetail">
    <div class="card-cover media-zoom">
      <img :src="item.cover" :alt="item.name" loading="lazy" />
      <span class="tag" :class="levelClass">{{ item.level }}</span>
      <button class="fav-btn" :class="{ active: favStore.isFavorited(item.id) }" @click="toggleFav">
        <el-icon><i-ep-star-filled v-if="favStore.isFavorited(item.id)" /><i-ep-star v-else /></el-icon>
      </button>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="tag">{{ item.category }}</span>
        <span class="meta-region">· {{ item.region }}</span>
      </div>
      <h3 class="card-title cn-title">{{ item.name }}</h3>
      <p class="card-summary">{{ item.summary }}</p>
      <div class="card-foot">
        <span class="foot-text">{{ item.city }} · {{ item.level }}</span>
        <span class="view-detail">查看详情 <el-icon><i-ep-right /></el-icon></span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.heritage-card {
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-cover {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: $color-bg-soft;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .tag {
    position: absolute;
    top: 12px; left: 12px;
  }
}

.fav-btn {
  position: absolute;
  top: 10px; right: 10px;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: $color-text-mute;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: all 0.3s $ease-soft;
  .el-icon { font-size: 18px; }
  &:hover {
    color: $color-vermilion;
    transform: scale(1.08);
  }
  &.active {
    background: $color-vermilion;
    color: #fff;
  }
}

.card-body {
  flex: 1;
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  .meta-region {
    font-size: 12px;
    color: $color-text-mute;
  }
}

.card-title {
  font-size: 19px;
  font-weight: 600;
  color: $color-text;
  letter-spacing: 0.08em;
  margin-bottom: 8px;
  line-height: 1.4;
}

.card-summary {
  font-size: 13px;
  color: $color-text-soft;
  line-height: 1.7;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-foot {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px dashed $color-line;

  .foot-text {
    font-size: 12px;
    color: $color-text-mute;
    letter-spacing: 0.05em;
  }
  .view-detail {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 13px;
    color: $color-vermilion;
    transition: gap 0.3s;
  }
}

.heritage-card:hover .view-detail {
  gap: 8px;
}
</style>