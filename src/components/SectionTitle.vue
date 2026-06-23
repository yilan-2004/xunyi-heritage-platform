<script setup>
defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  enTitle: { type: String, default: '' },
  align: { type: String, default: 'center' },  // left / center
  decor: { type: Boolean, default: true }
})
</script>

<template>
  <div class="section-title" :class="['align-' + align]">
    <div v-if="enTitle" class="en-title">{{ enTitle }}</div>
    <div class="title-row">
      <h2 class="cn-title">{{ title }}</h2>
      <div v-if="$slots.extra" class="extra">
        <slot name="extra" />
      </div>
    </div>
    <div v-if="decor" class="decor">
      <span class="line"></span>
      <span class="diamond"></span>
      <span class="line"></span>
    </div>
    <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.section-title {
  margin-bottom: 48px;

  .en-title {
    font-size: 12px;
    letter-spacing: 0.4em;
    color: $color-gold;
    margin-bottom: 12px;
    text-transform: uppercase;
    font-family: serif;
  }

  h2 {
    font-size: 34px;
    color: $color-text;
    letter-spacing: 0.18em;
    margin-bottom: 14px;
    font-family: $font-cn;
  }

  .title-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 32px;
    flex-wrap: wrap;
    h2 { margin-bottom: 0; }
    .extra { margin-bottom: 14px; }
  }

  &.align-left {
    text-align: left;
    .title-row, .decor, .subtitle { justify-content: flex-start; margin-left: 0; }
    h2 { margin-bottom: 0; }
  }

  .decor {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-bottom: 12px;

    .line {
      width: 60px; height: 1px;
      background: linear-gradient(90deg, transparent, $color-gold, transparent);
    }
    .diamond {
      width: 8px; height: 8px;
      border: 1px solid $color-vermilion;
      transform: rotate(45deg);
      background: $color-paper;
    }
  }

  .subtitle {
    font-size: 14px;
    color: $color-text-soft;
    letter-spacing: 0.08em;
    line-height: 1.8;
    max-width: 640px;
    margin: 0 auto;
  }

  &.align-left {
    text-align: left;
    .decor, .subtitle { justify-content: flex-start; margin-left: 0; }
    .decor { justify-content: flex-start; }
    .subtitle { margin-left: 0; }
  }
}

@media (max-width: 768px) {
  .section-title h2 { font-size: 26px; }
}
</style>