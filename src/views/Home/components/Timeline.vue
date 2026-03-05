<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { NIcon, NButton } from 'naive-ui'
import { LinkOutline } from '@vicons/ionicons5'
import ArrowUpOutline from '@vicons/ionicons5/ArrowUpOutline'
import CreateOutline from '@vicons/ionicons5/CreateOutline'

// 轮播图数据
const carouselItems = ref([
  {
    id: 1,
    title: '校园网使用指南',
    date: '2024/03/07',
    description: '快来这里get校园网使用方法~~',
    detail: '这里教会大家如何给校园网充值、多种设备多种方式多种方式连接校园网（ˉ▽ˉ；）',
    image: '/carousel-1.jpg',
    link: '#'
  },
  {
    id: 2,
    title: '新生入学指导',
    date: '2024/03/10',
    description: '帮助新生快速适应校园生活',
    detail: '包含校园卡使用、宿舍网络配置、常用软件推荐等内容',
    image: '/carousel-2.jpg',
    link: '#'
  },
  {
    id: 3,
    title: '技术讲座预告',
    date: '2024/03/15',
    description: '邀请业界专家分享前沿技术',
    detail: '涵盖人工智能、云计算、网络安全等热门领域',
    image: '/carousel-3.jpg',
    link: '#'
  }
])

// 时间轴事件数据
const timelineEvents = ref([
  {
    date: '2024/03/07',
    title: '网络安全宣传周系列活动',
    description: '网络安全为人民，网络安全靠人民',
    link: '#'
  },
  {
    date: '2024/03/18 19:00',
    title: '计算机知识科普讲座来啦',
    description: '更有直播福利环节等你来哦~',
    link: '#'
  },
  {
    date: '2024/03/25 7:30-12:00',
    title: '网协迎新外场活动~~',
    description: '多彩小游戏还有奖品哦~(๑•̀ㅂ•́)و✧',
    link: '#'
  },
  {
    date: '2024/03/25 晚上',
    title: '网协迎新宣讲会',
    description: '快到碗里来~~',
    link: '#'
  }
])

// 当前轮播索引
const currentIndex = ref(0)
let carouselTimer = null

// 切换到指定索引
const goToSlide = (index) => {
  currentIndex.value = index
}

// 下一张
const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % carouselItems.value.length
}

// 上一张
const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + carouselItems.value.length) % carouselItems.value.length
}

// 自动轮播
const startAutoPlay = () => {
  carouselTimer = setInterval(() => {
    nextSlide()
  }, 5000)
}

const stopAutoPlay = () => {
  if (carouselTimer) {
    clearInterval(carouselTimer)
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})

// 滚动到顶部
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// 反馈功能
const handleFeedback = () => {
  alert('反馈功能开发中...')
}
</script>

<template>
  <div class="timeline-container">
    <div class="timeline-content">
      <!-- 左侧：轮播图 -->
      <div class="carousel-section">
        <div class="carousel-wrapper" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
          <div class="carousel-slides" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
            <div 
              v-for="item in carouselItems" 
              :key="item.id" 
              class="carousel-slide"
            >
              <div class="slide-content">
                <div class="slide-image">
                  <!-- 占位图，可替换为实际图片 -->
                  <div class="image-placeholder">
                    <span class="placeholder-icon">📢</span>
                  </div>
                </div>
                <div class="slide-info">
                  <h3 class="slide-title">{{ item.title }}</h3>
                  <p class="slide-date">{{ item.date }}</p>
                  <p class="slide-description">{{ item.description }}</p>
                  <p class="slide-detail">{{ item.detail }}</p>
                  <a :href="item.link" class="slide-link">
                    Learn more >>>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- 轮播控制按钮 -->
          <button class="carousel-btn prev" @click="prevSlide">‹</button>
          <button class="carousel-btn next" @click="nextSlide">›</button>

          <!-- 指示器 -->
          <div class="carousel-indicators">
            <span 
              v-for="(item, index) in carouselItems" 
              :key="index"
              :class="['indicator', { active: currentIndex === index }]"
              @click="goToSlide(index)"
            ></span>
          </div>
        </div>
      </div>

      <!-- 右侧：时间轴 -->
      <div class="timeline-section">
        <div class="timeline-item" v-for="(event, index) in timelineEvents" :key="index">
          <div class="timeline-dot"></div>
          <div class="timeline-card">
            <div class="event-date">{{ event.date }}</div>
            <a :href="event.link" class="event-title">
              {{ event.title }}
              <n-icon size="16" class="link-icon">
                <LinkOutline />
              </n-icon>
            </a>
            <div class="event-description">{{ event.description }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右下角功能按钮 -->
    <div class="action-buttons">
      <n-button circle size="large" class="action-btn" @click="scrollToTop">
        <template #icon>
          <n-icon size="20">
            <ArrowUpOutline />
          </n-icon>
        </template>
      </n-button>
      <n-button circle size="large" class="action-btn" @click="handleFeedback">
        <template #icon>
          <n-icon size="20">
            <CreateOutline />
          </n-icon>
        </template>
      </n-button>
    </div>
  </div>
</template>

<style scoped>
.timeline-container {
  width: 100%;
  padding: 60px 20px;
  background: #f5f7fa;
}

.timeline-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

/* 左侧轮播图 */
.carousel-section {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.carousel-wrapper {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.carousel-slides {
  display: flex;
  transition: transform 0.5s ease-in-out;
}

.carousel-slide {
  min-width: 100%;
  flex-shrink: 0;
}

.slide-content {
  padding: 30px;
}

.slide-image {
  margin-bottom: 20px;
}

.image-placeholder {
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-icon {
  font-size: 4rem;
}

.slide-info {
  text-align: center;
}

.slide-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.slide-date {
  font-size: 0.9rem;
  color: #999;
  margin-bottom: 12px;
}

.slide-description {
  font-size: 1rem;
  color: #666;
  margin-bottom: 8px;
}

.slide-detail {
  font-size: 0.9rem;
  color: #888;
  line-height: 1.6;
  margin-bottom: 16px;
}

.slide-link {
  display: inline-block;
  color: #667eea;
  text-decoration: none;
  font-size: 0.95rem;
  transition: all 0.3s;
}

.slide-link:hover {
  color: #764ba2;
  transform: translateX(4px);
}

/* 轮播控制按钮 */
.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.carousel-btn:hover {
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.carousel-btn.prev {
  left: 15px;
}

.carousel-btn.next {
  right: 15px;
}

/* 指示器 */
.carousel-indicators {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 10;
}

.indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s;
}

.indicator.active {
  width: 24px;
  border-radius: 4px;
  background: white;
}

/* 右侧时间轴 */
.timeline-section {
  position: relative;
}

.timeline-item {
  position: relative;
  padding-left: 40px;
  margin-bottom: 30px;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: 11px;
  top: 30px;
  bottom: -30px;
  width: 2px;
  background: #e0e0e0;
}

.timeline-item:last-child::before {
  display: none;
}

.timeline-dot {
  position: absolute;
  left: 0;
  top: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #4CAF50;
  border: 4px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1;
}

.timeline-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.timeline-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.event-date {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 8px;
}

.event-title {
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: color 0.3s;
}

.event-title:hover {
  color: #667eea;
}

.link-icon {
  color: #667eea;
}

.event-description {
  font-size: 0.95rem;
  color: #666;
  line-height: 1.6;
}

/* 右下角功能按钮 */
.action-buttons {
  position: fixed;
  right: 40px;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 100;
}

.action-btn {
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s;
}

.action-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

/* 响应式设计 */
@media only screen and (max-width: 1024px) {
  .timeline-content {
    grid-template-columns: 1fr;
  }
}

@media only screen and (max-width: 768px) {
  .timeline-container {
    padding: 40px 15px;
  }

  .slide-content {
    padding: 20px;
  }

  .image-placeholder {
    height: 150px;
  }

  .placeholder-icon {
    font-size: 3rem;
  }

  .slide-title {
    font-size: 1.2rem;
  }

  .carousel-btn {
    width: 32px;
    height: 32px;
    font-size: 1.2rem;
  }

  .timeline-item {
    padding-left: 30px;
  }

  .timeline-dot {
    width: 20px;
    height: 20px;
    left: -2px;
  }

  .timeline-card {
    padding: 15px;
  }

  .action-buttons {
    right: 20px;
    bottom: 20px;
  }

  .action-btn {
    width: 48px;
    height: 48px;
  }
}
</style>
