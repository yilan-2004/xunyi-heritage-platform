<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const navItems = [
  { label: '首页', to: '/home' },
  { label: '非遗宝库', to: '/heritage' },
  { label: '非遗地图', to: '/map' },
  { label: '匠心传承', to: '/inheritance' }
]

const year = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="container footer-inner">
      <!-- 上 -->
      <div class="footer-top">
        <div class="brand">
          <div class="brand-logo cn-title">寻遗</div>
          <p class="brand-desc">
            一座属于中国人的非遗数字展馆。<br />
            以数字之名，让千年手艺照见当下生活。
          </p>
          <div class="brand-stamp">印 · 传承</div>
        </div>

        <div class="footer-cols">
          <div class="col">
            <h4>寻遗导航</h4>
            <ul>
              <li v-for="n in navItems" :key="n.to" @click="router.push(n.to)">
                {{ n.label }}
              </li>
            </ul>
          </div>
          <div class="col">
            <h4>非遗分类</h4>
            <ul>
              <li>传统技艺</li>
              <li>传统美术</li>
              <li>传统音乐</li>
              <li>传统戏剧</li>
              <li>民俗文化</li>
            </ul>
          </div>
          <div class="col">
            <h4>关于我们</h4>
            <ul>
              <li>平台介绍</li>
              <li>合作机构</li>
              <li>志愿者招募</li>
              <li>意见反馈</li>
              <li>联系方式</li>
            </ul>
          </div>
          <div class="col">
            <h4>文化脉搏</h4>
            <p class="slogan">
              "以匠心，致岁月。<br />
              以数字，传遗韵。"
            </p>
            <div class="divider-line"></div>
            <p class="contact">xunyi@culture-heritage.cn</p>
          </div>
        </div>
      </div>

      <!-- 中 — 平台介绍锚点 -->
      <div id="about" class="footer-about">
        <div class="about-decor"><i></i><i></i><i></i></div>
        <h3 class="cn-title">关于寻遗</h3>
        <p>
          寻遗，是一座永不落幕的非物质文化遗产数字展馆。我们以现代技术重新呈现
          <em>传统技艺、美术、音乐、戏剧、民俗、医药与文学</em>，让每一项非遗都拥有
          一份可被记录、可被检索、可被收藏、可被分享的数字档案。
        </p>
        <p>
          从江浙的苏绣云锦，到川陕的剪纸泥塑；从闽粤的木偶醒狮，到云岭的扎染青瓷——
          平台汇聚 <span class="hl">128</span> 项代表性项目，<span class="hl">56</span> 位匠心传承人，
          覆盖 <span class="hl">18</span> 个文化区域。我们希望，当你点开一个项目，看见的不只是
          一段介绍，而是一段鲜活的、与你相遇的时光。
        </p>
        <div class="motto">
          <span class="cn-title">"承古拓新，文脉永续"</span>
        </div>
      </div>

      <!-- 下 -->
      <div class="footer-bottom">
        <div class="copyright">
          © {{ year }} 寻遗 · 非物质文化遗产数字宣传平台 · 课程设计作品
        </div>
        <div class="beian">非遗 · 让美好永续 ✦ 让匠心可见</div>
      </div>
    </div>

    <!-- 装饰水墨山 -->
    <svg class="footer-mountain" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,200 L120,120 L220,160 L360,80 L520,140 L640,100 L820,150 L980,90 L1140,140 L1280,110 L1440,160 L1440,200 Z" fill="rgba(49,92,90,0.08)"/>
      <path d="M0,200 L160,160 L300,180 L460,140 L620,170 L760,150 L920,180 L1080,160 L1220,180 L1440,170 L1440,200 Z" fill="rgba(49,92,90,0.15)"/>
    </svg>
  </footer>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.app-footer {
  position: relative;
  margin-top: 80px;
  background: #2B2926;
  color: #d8cfb8;
  overflow: hidden;
}

.footer-mountain {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  width: 100%;
  height: 200px;
  pointer-events: none;
}

.footer-inner {
  position: relative;
  z-index: 1;
  padding-top: 72px;
  padding-bottom: 32px;
}

.footer-top {
  display: grid;
  grid-template-columns: 1.1fr 2.4fr;
  gap: 60px;
  padding-bottom: 56px;
  border-bottom: 1px solid rgba(232, 225, 213, 0.12);

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

.brand {
  position: relative;
  padding-right: 20px;

  .brand-logo {
    font-size: 32px;
    font-weight: 700;
    letter-spacing: 0.3em;
    color: $color-gold;
    margin-bottom: 16px;
  }
  .brand-desc {
    font-size: 14px;
    line-height: 1.9;
    color: rgba(216, 207, 184, 0.85);
  }
  .brand-stamp {
    margin-top: 24px;
    display: inline-block;
    padding: 6px 16px;
    background: $color-vermilion;
    color: #fff;
    font-family: $font-deco;
    font-size: 14px;
    letter-spacing: 0.25em;
    border-radius: 4px;
    transform: rotate(-4deg);
    box-shadow: 0 4px 12px rgba(166, 64, 54, 0.4);
  }
}

.footer-cols {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  @media (max-width: 768px) { grid-template-columns: repeat(2, 1fr); }
}

.col {
  h4 {
    color: $color-gold;
    font-size: 15px;
    margin-bottom: 18px;
    letter-spacing: 0.15em;
    position: relative;
    padding-left: 12px;
    &::before {
      content: '';
      position: absolute;
      left: 0; top: 7px;
      width: 4px; height: 14px;
      background: $color-vermilion;
      border-radius: 1px;
    }
  }

  ul li {
    font-size: 13px;
    color: rgba(216, 207, 184, 0.7);
    padding: 5px 0;
    cursor: pointer;
    transition: color 0.3s;
    &:hover { color: $color-gold; }
  }

  .slogan {
    font-family: $font-deco;
    color: $color-gold;
    line-height: 1.9;
    font-size: 14px;
  }
  .divider-line {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(185, 151, 91, 0.4), transparent);
    margin: 14px 0;
  }
  .contact {
    font-size: 12px;
    color: rgba(216, 207, 184, 0.55);
    letter-spacing: 0.05em;
  }
}

.footer-about {
  padding: 56px 0;
  text-align: center;
  position: relative;

  .about-decor {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 18px;
    i {
      width: 4px; height: 4px;
      background: $color-gold;
      transform: rotate(45deg);
      display: inline-block;
      opacity: 0.6;
    }
    i:nth-child(2) { width: 6px; height: 6px; opacity: 0.9; }
    i:nth-child(3) { opacity: 0.6; }
  }

  h3 {
    font-size: 26px;
    color: $color-gold;
    letter-spacing: 0.35em;
    margin-bottom: 22px;
    &::after {
      content: '';
      display: block;
      width: 60px; height: 2px;
      background: $color-vermilion;
      margin: 12px auto 0;
    }
  }

  p {
    max-width: 780px;
    margin: 0 auto 14px;
    font-size: 14px;
    line-height: 2;
    color: rgba(216, 207, 184, 0.85);
    em { color: $color-gold; font-style: normal; }
    .hl {
      color: $color-vermilion-2;
      font-weight: 600;
      font-family: $font-cn;
      font-size: 16px;
      margin: 0 2px;
    }
  }

  .motto {
    margin-top: 32px;
    padding-top: 28px;
    border-top: 1px solid rgba(185, 151, 91, 0.2);
    span {
      font-size: 20px;
      color: $color-vermilion-2;
      letter-spacing: 0.3em;
    }
  }
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 24px;
  border-top: 1px solid rgba(232, 225, 213, 0.12);
  font-size: 12px;
  color: rgba(216, 207, 184, 0.55);
  letter-spacing: 0.05em;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }

  .beian {
    color: $color-gold;
    letter-spacing: 0.15em;
  }
}
</style>