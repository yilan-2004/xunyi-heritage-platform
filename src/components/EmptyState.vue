<script setup>
defineProps({
  text: { type: String, default: '暂无相关数据' },
  hint: { type: String, default: '换个关键词或筛选条件试试' },
  icon: { type: String, default: 'i-ep-search' }
})
</script>

<template>
  <div class="empty-state">
    <div class="empty-icon">
      <el-icon><component :is="icon" /></el-icon>
    </div>
    <p class="empty-text">{{ text }}</p>
    <p class="empty-hint">{{ hint }}</p>
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.empty-state {
  padding: 80px 20px;
  text-align: center;

  .empty-icon {
    width: 88px; height: 88px;
    margin: 0 auto 24px;
    border-radius: 50%;
    background: $color-bg-soft;
    border: 1px dashed $color-line-3;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $color-gold;
    .el-icon { font-size: 36px; }
  }

  .empty-text {
    font-family: $font-cn;
    font-size: 18px;
    color: $color-text;
    letter-spacing: 0.1em;
    margin-bottom: 8px;
  }

  .empty-hint {
    font-size: 13px;
    color: $color-text-mute;
    letter-spacing: 0.05em;
  }
}
</style>