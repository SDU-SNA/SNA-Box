<script setup>
import {
  NLayoutHeader,
  NGrid,
  NGi,
  NButton,
  NIcon,
  NDropdown,
  useMessage
} from 'naive-ui'
import { useRouter, useRoute } from 'vue-router'
import { h } from 'vue'
import Github from '@vicons/fa/Github'
import ShareSocialOutline from '@vicons/ionicons5/ShareSocialOutline'
import BarsOutlined from '@vicons/antd/BarsOutlined'
import HomeOutline from '@vicons/ionicons5/HomeOutline'
import InformationCircleOutline from '@vicons/ionicons5/InformationCircleOutline'
import GridOutline from '@vicons/ionicons5/GridOutline'
import MailOutline from '@vicons/ionicons5/MailOutline'
import Clipboard from 'clipboard'
import { onMounted } from 'vue'

window.$message = useMessage()
const router = useRouter()
const route = useRoute()

const renderIcon = (icon) => {
  return () => {
    return h(NIcon, null, {
      default: () => h(icon)
    })
  }
}

// 导航菜单
const menuOptions = [
  {
    label: '首页',
    key: 'home',
    icon: renderIcon(HomeOutline)
  },
  {
    label: '关于我们',
    key: 'about',
    icon: renderIcon(InformationCircleOutline)
  },
  {
    label: '服务项目',
    key: 'services',
    icon: renderIcon(GridOutline)
  },
  {
    label: '联系我们',
    key: 'contact',
    icon: renderIcon(MailOutline)
  }
]

const handleSelect = (key) => {
  router.push({ name: key })
}

const jumpTo = (url) => {
  window.open(url)
}

onMounted(() => {
  const clipboard = new Clipboard('.clipbtn')
  clipboard.on('success', () => {
    window.$message.success('链接已复制到剪贴板')
  })
})

const currentUrl = () => {
  return document.location.host + '/#' + route.path
}

</script>

<template>
  <n-layout-header bordered>
    <div class="header-container">
      <!-- Logo -->
      <div class="logo-section" @click="router.push('/')">
        <img 
          src="@/assets/logo.png" 
          alt="SDU-SNA" 
          class="logo-img"
        >
      </div>

      <!-- 桌面端导航 -->
      <div class="nav-section">
        <n-button
          v-for="item in menuOptions"
          :key="item.key"
          text
          @click="handleSelect(item.key)"
          class="nav-btn"
        >
          <n-icon :size="20">
            <component :is="item.icon" />
          </n-icon>
          <span class="nav-text">{{ item.label }}</span>
        </n-button>
      </div>

      <!-- 右侧按钮组 -->
      <div class="action-section">
        <n-button text @click="jumpTo('https://github.com')" class="icon-btn">
          <n-icon :size="22">
            <Github />
          </n-icon>
        </n-button>
        <n-button class="clipbtn icon-btn" :data-clipboard-text="currentUrl()" text>
          <n-icon :size="22">
            <ShareSocialOutline />
          </n-icon>
        </n-button>
      </div>

      <!-- 移动端 -->
      <div class="mobile-section">
        <span class="mobile-title">SDU-SNA</span>
        <n-dropdown :options="menuOptions" @select="handleSelect" size="huge">
          <n-button text class="mobile-menu-btn">
            <n-icon :size="24">
              <BarsOutlined />
            </n-icon>
          </n-button>
        </n-dropdown>
      </div>
    </div>
  </n-layout-header>
</template>

<style scoped>
.n-layout-header {
  padding: 0;
  background: white;
  height: 60px;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo区域 */
.logo-section {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 8px 0;
}

.logo-img {
  width: 32px;
  height: 32px;
  object-fit: contain;
  transition: transform 0.3s;
}

.logo-img:hover {
  transform: scale(1.05);
}

/* 导航区域 */
.nav-section {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  margin-left: 40px;
}

.nav-btn {
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s;
  white-space: nowrap;
}

.nav-btn:hover {
  color: #667eea;
}

.nav-text {
  font-size: 16px;
}

/* 右侧按钮区域 */
.action-section {
  display: flex;
  align-items: center;
  gap: 4px;
}

.icon-btn {
  padding: 8px 12px;
  transition: all 0.3s;
}

.icon-btn:hover {
  color: #667eea;
}

/* 移动端 */
.mobile-section {
  display: none;
  align-items: center;
  gap: 16px;
  width: 100%;
  justify-content: space-between;
}

.mobile-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
}

.mobile-menu-btn {
  padding: 8px;
}

/* 移除按钮焦点边框 */
:deep(.n-button:focus) {
  border: transparent;
  outline: none;
}

:deep(.n-button) {
  border: none;
}

/* 响应式 */
@media only screen and (max-width: 768px) {
  .header-container {
    padding: 0 20px;
  }

  .logo-section,
  .nav-section,
  .action-section {
    display: none;
  }

  .mobile-section {
    display: flex;
  }
}
</style>
