<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 480
}

function back() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <transition name="fade">
    <button
      v-show="visible"
      class="back-top"
      @click="back"
      aria-label="返回顶部"
    >
      <el-icon><i-ep-top /></el-icon>
      <span>顶部</span>
    </button>
  </transition>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.back-top {
  position: fixed;
  right: 28px;
  bottom: 56px;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: $color-paper;
  border: 1px solid $color-line-2;
  color: $color-vermilion;
  box-shadow: $shadow-md;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 11px;
  cursor: pointer;
  z-index: 90;
  transition: all 0.3s $ease-soft;

  &:hover {
    background: $color-vermilion;
    color: #fff;
    transform: translateY(-3px);
    box-shadow: $shadow-hover;
  }

  .el-icon { font-size: 18px; }

  @media (max-width: 768px) {
    right: 16px;
    bottom: 24px;
    width: 44px; height: 44px;
    span { display: none; }
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>