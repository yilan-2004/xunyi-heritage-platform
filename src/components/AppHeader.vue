<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const scrolled = ref(false)
const drawerOpen = ref(false)
const menuOpen = ref(false)

const menus = [
  { name: '首页', path: '/home' },
  { name: '非遗宝库', path: '/heritage' },
  { name: '非遗地图', path: '/map' },
  { name: '匠心传承', path: '/inheritance' },
  { name: '关于寻遗', path: '/home', anchor: '#about' }
]

const activeName = ref('首页')

function isActive(menu) {
  if (menu.anchor) return false
  if (menu.path === '/home') {
    return route.path === '/' || route.path === '/home'
  }
  return route.path === menu.path || route.path.startsWith(menu.path + '/')
}

function handleNav(menu) {
  if (menu.anchor) {
    router.push(menu.path).then(() => {
      setTimeout(() => {
        const el = document.querySelector(menu.anchor)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    })
  } else {
    router.push(menu.path)
  }
  drawerOpen.value = false
}

function onScroll() {
  scrolled.value = window.scrollY > 60
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(() => route.path, (p) => {
  const m = menus.find(x => !x.anchor && (x.path === p || (x.path === '/home' && (p === '/' || p === '/home')) || p.startsWith(x.path + '/')))
  activeName.value = m?.name || '首页'
}, { immediate: true })
</script>

<template>
  <header class="app-header" :class="{ scrolled, transparent: route.path === '/home' && !scrolled }">
    <div class="container header-inner">
      <!-- Logo -->
      <div class="logo" @click="handleNav(menus[0])">
        <div class="logo-mark">
          <span>遗</span>
        </div>
        <div class="logo-text">
          <div class="logo-title cn-title">寻遗</div>
          <div class="logo-sub">非遗数字宣传平台</div>
        </div>
      </div>

      <!-- 桌面菜单 -->
      <nav class="nav-menu">
        <div
          v-for="m in menus"
          :key="m.name"
          class="nav-item"
          :class="{ active: isActive(m) }"
          @click="handleNav(m)"
        >
          <span>{{ m.name }}</span>
          <i class="active-bar"></i>
        </div>
      </nav>

      <!-- 移动端菜单按钮 -->
      <button class="menu-toggle" @click="drawerOpen = true" aria-label="菜单">
        <el-icon><i-ep-menu /></el-icon>
      </button>
    </div>
  </header>

  <!-- 抽屉 -->
  <el-drawer
    v-model="drawerOpen"
    direction="rtl"
    size="280px"
    :with-header="false"
    class="nav-drawer"
  >
    <div class="drawer-inner">
      <div class="drawer-logo cn-title">寻遗</div>
      <div class="drawer-list">
        <div
          v-for="m in menus"
          :key="m.name"
          class="drawer-item"
          :class="{ active: isActive(m) }"
          @click="handleNav(m)"
        >
          <span>{{ m.name }}</span>
          <i class="drawer-dot"></i>
        </div>
      </div>
      <div class="drawer-foot">
        非物质文化遗产数字宣传平台
      </div>
    </div>
  </el-drawer>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.app-header {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: $header-h;
  z-index: 100;
  transition: all 0.4s $ease-soft;
  background: rgba(246, 241, 231, 0.0);
  backdrop-filter: blur(0);

  &.scrolled {
    background: rgba(246, 241, 231, 0.92);
    backdrop-filter: blur(12px);
    box-shadow: 0 1px 0 rgba(232, 225, 213, 0.8), 0 4px 16px rgba(43, 41, 38, 0.06);
  }

  &.transparent {
    .nav-item, .logo-title, .logo-sub, .menu-toggle {
      color: #fff;
    }
    .nav-item .active-bar { background: #fff; }
    .logo-mark {
      background: rgba(255,255,255,0.15);
      border-color: rgba(255,255,255,0.5);
      color: #fff;
    }
  }
}

.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  user-select: none;
}
.logo-mark {
  width: 40px; height: 40px;
  border-radius: $radius-sm;
  background: $color-vermilion;
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-family: $font-deco;
  font-size: 22px;
  letter-spacing: 0;
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0 4px 14px rgba(166, 64, 54, 0.3);
}
.logo-title {
  font-size: 22px;
  font-weight: 700;
  color: $color-vermilion;
  letter-spacing: 0.18em;
  line-height: 1.1;
}
.logo-sub {
  font-size: 11px;
  color: $color-text-soft;
  letter-spacing: 0.18em;
  margin-top: 2px;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 36px;
  @media (max-width: 880px) { display: none; }
}

.nav-item {
  position: relative;
  font-size: 15px;
  color: $color-text;
  cursor: pointer;
  padding: 6px 2px;
  letter-spacing: 0.1em;
  transition: color 0.3s $ease-soft;
  &:hover { color: $color-vermilion; }
  &.active {
    color: $color-vermilion;
    font-weight: 600;
    .active-bar {
      transform: scaleX(1);
    }
  }
}

.active-bar {
  position: absolute;
  left: 50%; bottom: -6px;
  width: 18px; height: 2px;
  background: $color-vermilion;
  border-radius: 1px;
  transform: translateX(-50%) scaleX(0);
  transform-origin: center;
  transition: transform 0.3s $ease-soft;
}

.menu-toggle {
  display: none;
  font-size: 22px;
  color: $color-text;
  @media (max-width: 880px) { display: flex; }
}

.nav-drawer {
  :deep(.el-drawer__body) { padding: 0; background: $color-bg; }
}

.drawer-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 80px 32px 32px;
}

.drawer-logo {
  font-size: 28px;
  font-weight: 700;
  color: $color-vermilion;
  letter-spacing: 0.3em;
  margin-bottom: 48px;
  text-align: center;
  padding-bottom: 32px;
  border-bottom: 1px solid $color-line;
  position: relative;
  &::after {
    content: '';
    position: absolute;
    left: 50%; bottom: -6px;
    width: 60px; height: 6px;
    background: $color-vermilion;
    transform: translateX(-50%) rotate(45deg);
    border: 1px solid $color-bg;
  }
}

.drawer-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.drawer-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  font-size: 16px;
  color: $color-text;
  cursor: pointer;
  border-radius: $radius-md;
  transition: all 0.3s $ease-soft;
  &:hover { background: $color-bg-soft; color: $color-vermilion; }
  &.active {
    color: $color-vermilion;
    background: rgba(166, 64, 54, 0.06);
    font-weight: 600;
    .drawer-dot { background: $color-vermilion; }
  }
}

.drawer-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: transparent;
  transition: background 0.3s $ease-soft;
}

.drawer-foot {
  text-align: center;
  font-size: 12px;
  color: $color-text-mute;
  letter-spacing: 0.2em;
  padding-top: 24px;
  border-top: 1px solid $color-line;
}
</style>