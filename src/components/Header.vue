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
    key: 'home'
  },
  {
    label: '关于我们',
    key: 'about'
  },
  {
    label: '服务项目',
    key: 'services'
  },
  {
    label: '联系我们',
    key: 'contact'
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
        <div class="logo" @click="router.push('/')">
          <span class="logo-text">SDU-SNA</span>
        </div>
      </n-gi>

      <!-- 桌面端导航 -->
      <n-gi offset="0" span="0 s:20 l:20" class="desktop-nav">
        <n-button
          v-for="item in menuOptions"
          :key="item.key"
          text
          @click="handleSelect(item.key)"
        >
          <span style="font-size: 17px">{{ item.label }}</span>
        </n-button>
      </n-gi>

      <!-- GitHub -->
      <n-gi offset="0 s:10 l:10" span="0 s:2 l:2">
        <n-button text @click="jumpTo('https://github.com')">
          <n-icon :size="25">
            <Github />
          </n-icon>
        </n-button>
      </n-gi>

      <!-- 分享 -->
      <n-gi offset="0" span="0 s:2 l:2">
        <n-button class="clipbtn" :data-clipboard-text="currentUrl()" text>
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
          <n-button text>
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
  padding-top: 4px;
  padding-bottom: 3px;
}

.logo {
  padding-top: 0.6rem;
  cursor: pointer;
}

.logo-text {
  font-size: 1.2rem;
  font-weight: bold;
  color: #4680ff;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mobile-title {
  font-size: 1rem;
  display: inline-block;
  padding-top: 0.6rem;
}

.n-button {
  padding-top: 12px;
  padding-bottom: 14px;
}

@media only screen and (max-width: 767px) {
  .desktop-nav {
    display: none;
  }
}
</style>
