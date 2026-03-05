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
    <n-grid cols="48" x-gap="5px" item-responsive responsive="screen">
      <!-- Logo -->
      <n-gi offset="4" span="4 s:3 l:3">
        <img 
          src="/logo.png" 
          alt="SDU-SNA" 
          class="logo-img" 
          @click="router.push('/')"
          @error="(e) => e.target.style.display = 'none'"
        >
        <div v-if="!logoLoaded" class="logo-text" @click="router.push('/')">
          SDU-SNA
        </div>
      </n-gi>

      <!-- 桌面端导航 -->
      <n-gi offset="0" span="0 s:5 l:3" v-for="item in menuOptions" :key="item.key">
        <n-button
          text
          @click="handleSelect(item.key)"
          class="nav-btn"
        >
          <n-icon :size="25">
            <component :is="item.icon" />
          </n-icon>
          <span class="nav-text">{{ item.label }}</span>
        </n-button>
      </n-gi>

      <!-- GitHub -->
      <n-gi offset="0 s:10 l:10" span="0 s:2 l:2">
        <n-button text @click="jumpTo('https://github.com')" class="icon-btn">
          <n-icon :size="25">
            <Github />
          </n-icon>
        </n-button>
      </n-gi>

      <!-- 分享 -->
      <n-gi offset="0" span="0 s:2 l:2">
        <n-button class="clipbtn icon-btn" :data-clipboard-text="currentUrl()" text>
          <n-icon :size="25">
            <ShareSocialOutline />
          </n-icon>
        </n-button>
      </n-gi>

      <!-- 移动端标题 -->
      <n-gi offset="0" span="15 s:0 l:0">
        <span class="mobile-title">SDU-SNA</span>
      </n-gi>

      <!-- 移动端菜单 -->
      <n-gi offset="18" span="4 s:0 l:0">
        <n-dropdown :options="menuOptions" @select="handleSelect" size="huge">
          <n-button text class="icon-btn">
            <n-icon :size="25">
              <BarsOutlined />
            </n-icon>
          </n-button>
        </n-dropdown>
      </n-gi>
    </n-grid>
  </n-layout-header>
</template>

<style scoped>
.n-layout-header {
  padding: 4px 0 3px 0;
  background: white;
}

.logo-img {
  width: 28px;
  height: 28px;
  cursor: pointer;
  margin-top: 12px;
  object-fit: contain;
}

.logo-text {
  font-size: 1.2rem;
  font-weight: bold;
  color: #667eea;
  cursor: pointer;
  padding-top: 12px;
  display: inline-block;
}

/* 导航按钮样式 */
.nav-btn {
  padding: 12px 8px 14px 8px;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.3s;
}

.nav-btn:hover {
  color: #667eea;
}

.nav-text {
  font-size: 17px;
}

/* 图标按钮 */
.icon-btn {
  padding: 12px 8px 14px 8px;
}

.icon-btn:hover {
  color: #667eea;
}

.mobile-title {
  font-size: 1rem;
  display: inline-block;
  padding-top: 0.6rem;
  font-weight: 500;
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
@media only screen and (max-width: 767px) {
  .nav-btn,
  .icon-btn {
    display: none;
  }
}

@media only screen and (min-width: 768px) {
  .mobile-title {
    display: none;
  }
}
</style>
