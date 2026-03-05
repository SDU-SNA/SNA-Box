<script setup>
import { ref } from 'vue'
import {
  NLayout,
  NLayoutContent,
  NLayoutFooter,
  NSpace,
  NGradientText,
  NGrid,
  NGi,
  NImage,
  NIcon,
  NButton,
  NModal,
  NCard
} from 'naive-ui'
import ConnectWithoutContactRound from '@vicons/material/ConnectWithoutContactRound'
import LogoWechat from '@vicons/carbon/LogoWechat'
import AlternateEmailFilled from '@vicons/material/AlternateEmailFilled'
import Github from '@vicons/fa/Github'
import { LinkOutline } from '@vicons/ionicons5'

const showWechatModal = ref(false)
const showQQModal = ref(false)

const jumpTo = (url) => {
  window.open(url)
}
</script>

<template>
  <div style="margin-top: 30px">
    <n-layout style="overflow: hidden !important">
      <n-layout-content content-style="padding-bottom:20px;">
        <n-grid cols="2 s:6 l:8" x-gap="5px" item-responsive responsive="screen">
          <!-- 左侧：组织信息 -->
          <n-gi offset="0 s:1 l:1" span="2">
            <n-space justify="center">
              <div class="footer-logo">Logo</div>
            </n-space>
            <n-space justify="center">
              <span class="org-name-zh"><b>山东大学学生网络协会</b></span>
            </n-space>
            <n-space justify="center">
              <span class="org-name-en">Student Network Association of SDU</span>
            </n-space>
            <n-space justify="center">
              <span class="org-slogan">连接网络 · 共享知识</span>
            </n-space>
          </n-gi>

          <!-- 中间：联系方式 -->
          <n-gi offset="0" span="2" style="margin-top: 10px">
            <n-space justify="center">
              <n-space vertical>
                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <n-icon size="20" color="#3366FFFF">
                      <ConnectWithoutContactRound />
                    </n-icon>
                    <span style="font-size: large">
                      <b>联系我们</b>
                    </span>
                  </div>
                </n-space>

                <!-- QQ群 -->
                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <n-button text @click="showQQModal = true">
                      <n-icon size="18" color="#EB6969">
                        <AlternateEmailFilled />
                      </n-icon>
                      <span style="font-size: medium">QQ群：123456789</span>
                      <n-icon size="18">
                        <LinkOutline />
                      </n-icon>
                    </n-button>
                  </div>
                </n-space>

                <!-- 微信 -->
                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <n-button text @click="showWechatModal = true">
                      <n-icon size="18" color="#00D98D">
                        <LogoWechat />
                      </n-icon>
                      <span style="font-size: medium">微信：myorganization</span>
                      <n-icon size="18">
                        <LinkOutline />
                      </n-icon>
                    </n-button>
                  </div>
                </n-space>

                <!-- GitHub -->
                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <n-button text @click="jumpTo('https://github.com')">
                      <n-icon size="18">
                        <Github />
                      </n-icon>
                      <span style="font-size: medium">GitHub: myorg</span>
                      <n-icon size="18">
                        <LinkOutline />
                      </n-icon>
                    </n-button>
                  </div>
                </n-space>
              </n-space>
            </n-space>
          </n-gi>

          <!-- 右侧：相关链接 -->
          <n-gi offset="0" span="2 s:0 l:2">
            <n-space justify="center">
              <n-space vertical>
                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <span style="font-size: large">
                      <b>相关链接</b>
                    </span>
                  </div>
                </n-space>

                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <n-button text @click="jumpTo('https://example.com')">
                      <span style="font-size: medium">&nbsp; 链接1</span>
                      <n-icon size="18">
                        <LinkOutline />
                      </n-icon>
                    </n-button>
                  </div>
                </n-space>

                <n-space justify="center">
                  <div style="padding-bottom: 10px">
                    <n-button text @click="jumpTo('https://example.com')">
                      <span style="font-size: medium">&nbsp; 链接2</span>
                      <n-icon size="18">
                        <LinkOutline />
                      </n-icon>
                    </n-button>
                  </div>
                </n-space>
              </n-space>
            </n-space>
          </n-gi>
        </n-grid>
      </n-layout-content>

      <n-layout-footer bordered>
        <div class="copyright">
          <span>
            <n-gradient-text gradient="linear-gradient(62deg, #8EC5FC 0%, #E0C3FC 100%)">
              Copyright © 2024 山东大学学生网络协会 All Rights Reserved.
            </n-gradient-text>
          </span>
        </div>
      </n-layout-footer>
    </n-layout>

    <!-- 微信二维码弹窗 -->
    <n-modal v-model:show="showWechatModal">
      <n-card style="width: 600px" title="微信公众号" :bordered="false" size="huge">
        <p>微信扫描二维码关注公众号</p>
        <div style="text-align: center">
          <p>（这里放置二维码图片）</p>
        </div>
      </n-card>
    </n-modal>

    <!-- QQ群二维码弹窗 -->
    <n-modal v-model:show="showQQModal">
      <n-card style="width: 600px" title="QQ群" :bordered="false" size="huge">
        <p>使用手机QQ扫描二维码或搜索群号加入</p>
        <div style="text-align: center">
          <p>（这里放置二维码图片）</p>
        </div>
      </n-card>
    </n-modal>
  </div>
</template>

<style scoped>
.footer-logo {
  width: 40px;
  height: 40px;
  background: #4680ff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
}

.org-name-zh {
  font-size: large;
}

.org-name-en {
  font-family: Calibri;
  font-size: medium;
}

.org-slogan {
  font-size: medium;
}

.copyright {
  width: 100vw;
  padding-top: 15px;
  padding-bottom: 18px;
  font-size: 15px;
}

.n-layout-footer {
  background: transparent;
}
</style>
