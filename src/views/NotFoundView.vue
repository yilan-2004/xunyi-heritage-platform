<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="container">
      <div class="card">
        <div class="big">404</div>
        <h2 class="cn-title">此页未寻</h2>
        <p>抱歉，您访问的页面不存在或已被移走。</p>
        <button class="btn btn-primary" @click="router.push('/home')">返回首页</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.not-found {
  padding: calc(#{$header-h} + 80px) 0 120px;
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.card {
  max-width: 560px;
  margin: 0 auto;
  background: $color-paper;
  border: 1px solid $color-line;
  border-radius: $radius-lg;
  padding: 80px 40px;
  text-align: center;
  box-shadow: $shadow-md;

  .big {
    font-family: $font-cn;
    font-size: 120px;
    color: $color-vermilion;
    letter-spacing: 0.05em;
    line-height: 1;
    margin-bottom: 16px;
  }
  h2 {
    font-size: 28px;
    letter-spacing: 0.2em;
    margin-bottom: 16px;
  }
  p {
    color: $color-text-soft;
    margin-bottom: 28px;
  }
}
</style>