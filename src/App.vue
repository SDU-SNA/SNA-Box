<script setup>
import { NLayout, NLayoutContent, NLayoutFooter, NMessageProvider, NBackTop, NConfigProvider } from 'naive-ui'
import { useRouter, useRoute } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const router = useRouter()
const route = useRoute()

// 主题配置
const themeOverrides = {
  "Button": {
    "textColorHover": "#4680FFFF",
    "textColorPressed": "#1C81CFFF",
    "textColorTextHover": "#4680FFFF",
    "textColorFocus": "#4680FFFF",
    "textColorTextFocus": "#4680FFFF",
    "textColorTextPressed": "#1C81CFFF"
  }
}
</script>

<template>
  <n-message-provider>
    <n-back-top :right="100" :visibility-height="100" />
    <n-layout>
      <n-config-provider :theme-overrides="themeOverrides">
        <Header />
      </n-config-provider>
      
      <n-layout-content>
        <router-view />
      </n-layout-content>
      
      <n-layout-footer>
        <n-config-provider :theme-overrides="themeOverrides">
          <Footer />
        </n-config-provider>
      </n-layout-footer>
    </n-layout>
  </n-message-provider>
</template>

<style scoped>
</style>
