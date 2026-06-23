<template>
  <div class="placeholder-page">
    <div class="container">
      <div class="placeholder-card">
        <div class="step-tag">第四阶段</div>
        <h2 class="cn-title">非遗地图</h2>
        <p>ECharts 中国地图 / 8 个省份切换 / 饼图 + 柱状图</p>
        <p class="hint">（此页面将在第四阶段填充）</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.placeholder-page {
  padding: calc(#{$header-h} + 60px) 0 120px;
  min-height: 60vh;
}

.placeholder-card {
  background: $color-paper;
  border: 1px solid $color-line;
  border-radius: $radius-lg;
  padding: 80px 40px;
  text-align: center;
  box-shadow: $shadow-card;
}

.step-tag {
  display: inline-block;
  padding: 4px 14px;
  background: rgba(166, 64, 54, 0.08);
  color: $color-vermilion;
  font-size: 12px;
  letter-spacing: 0.2em;
  border-radius: $radius-pill;
  margin-bottom: 16px;
}

h2 {
  font-size: 32px;
  letter-spacing: 0.2em;
  margin-bottom: 16px;
}

p { color: $color-text-soft; margin-bottom: 8px; }
.hint { color: $color-text-mute; font-size: 12px; }
</style>