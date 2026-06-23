<script setup>
import { computed } from 'vue'

const props = defineProps({
  activity: { type: Object, required: true }
})

defineEmits(['signup'])

const statusInfo = computed(() => {
  return {
    '报名中': { cls: 's-on', label: '报名中' },
    '即将开始': { cls: 's-soon', label: '即将开始' },
    '进行中': { cls: 's-live', label: '进行中' },
    '已结束': { cls: 's-end', label: '已结束' }
  }[props.activity.status] || { cls: 's-soon', label: props.activity.status }
})

const canSignup = computed(() => props.activity.status === '报名中')
</script>

<template>
  <div class="activity-card paper-card">
    <div class="cover media-zoom">
      <img :src="activity.cover" :alt="activity.title" loading="lazy" />
      <span class="status" :class="statusInfo.cls">{{ statusInfo.label }}</span>
    </div>
    <div class="body">
      <div class="type">{{ activity.type }}</div>
      <h3 class="title cn-title">{{ activity.title }}</h3>
      <ul class="info">
        <li><el-icon><i-ep-calendar /></el-icon><span>{{ activity.date }}</span></li>
        <li><el-icon><i-ep-location /></el-icon><span>{{ activity.location }}</span></li>
        <li><el-icon><i-ep-user /></el-icon><span>名额 {{ activity.quota }} 人</span></li>
      </ul>
      <p class="desc">{{ activity.desc }}</p>
      <button
        class="btn btn-block"
        :class="canSignup ? 'btn-primary' : 'btn-ghost'"
        :disabled="!canSignup"
        @click="$emit('signup', activity)"
      >
        {{ canSignup ? '立即报名' : statusInfo.label }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.activity-card {
  display: flex;
  flex-direction: column;
}

.cover {
  position: relative;
  aspect-ratio: 16 / 9;
  background: $color-bg-soft;
  img {
    width: 100%; height: 100%;
    object-fit: cover;
  }
}

.status {
  position: absolute;
  top: 12px; left: 12px;
  padding: 4px 12px;
  font-size: 12px;
  border-radius: $radius-pill;
  letter-spacing: 0.1em;
  font-weight: 500;
  color: #fff;

  &.s-on { background: $color-vermilion; }
  &.s-soon { background: $color-gold; }
  &.s-live { background: $color-indigo; animation: seal-pulse 2s ease-in-out infinite; }
  &.s-end { background: rgba(43,41,38,0.55); }
}

.body {
  flex: 1;
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
}

.type {
  font-size: 12px;
  color: $color-gold;
  letter-spacing: 0.15em;
  margin-bottom: 6px;
}

.title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: $color-text;
  margin-bottom: 12px;
  line-height: 1.4;
}

.info {
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: $color-text-soft;
    .el-icon { font-size: 14px; color: $color-gold; }
  }
}

.desc {
  font-size: 13px;
  color: $color-text-soft;
  line-height: 1.7;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>