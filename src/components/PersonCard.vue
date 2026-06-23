<script setup>
defineProps({
  person: { type: Object, required: true }
})

defineEmits(['view'])
</script>

<template>
  <div class="person-card paper-card" @click="$emit('view', person)">
    <div class="cover media-zoom">
      <img :src="person.avatar" :alt="person.name" loading="lazy" />
      <div class="cover-decor"></div>
    </div>
    <div class="body">
      <h3 class="name cn-title">{{ person.name }}</h3>
      <div class="title">{{ person.title }}</div>
      <div class="meta">
        <span><el-icon><i-ep-location /></el-icon>{{ person.region }}</span>
        <span><el-icon><i-ep-medal /></el-icon>从艺 {{ person.years }} 年</span>
      </div>
      <p class="quote">"{{ person.quote }}"</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.person-card {
  cursor: pointer;
  text-align: center;
}

.cover {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: $color-bg-soft;
  img {
    width: 100%; height: 100%;
    object-fit: cover;
  }
}

.cover-decor {
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: $radius-md;
  pointer-events: none;
  &::before, &::after {
    content: '';
    position: absolute;
    width: 14px; height: 14px;
    border-color: $color-gold;
    border-style: solid;
  }
  &::before {
    top: -1px; left: -1px;
    border-width: 2px 0 0 2px;
  }
  &::after {
    bottom: -1px; right: -1px;
    border-width: 0 2px 2px 0;
  }
}

.body {
  padding: 18px 20px 22px;
}

.name {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: $color-text;
  margin-bottom: 4px;
}

.title {
  font-size: 12px;
  color: $color-vermilion;
  letter-spacing: 0.18em;
  margin-bottom: 10px;
}

.meta {
  display: flex;
  justify-content: center;
  gap: 14px;
  font-size: 12px;
  color: $color-text-soft;
  margin-bottom: 14px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    .el-icon { font-size: 14px; color: $color-gold; }
  }
}

.quote {
  font-family: $font-deco;
  font-size: 13px;
  color: $color-text-soft;
  letter-spacing: 0.05em;
  line-height: 1.8;
  border-top: 1px dashed $color-line;
  padding-top: 12px;
}
</style>