<script setup>
import { ref } from 'vue'
import { NSpace, NIcon, NButton } from 'naive-ui'
import { LinkOutline } from '@vicons/ionicons5'
import ArrowUpOutline from '@vicons/ionicons5/ArrowUpOutline'
import CreateOutline from '@vicons/ionicons5/CreateOutline'

// 活动数据
const activities = ref([
  {
    date: '2024/03/15',
    title: '春季技术分享会',
    description: '邀请业界专家分享最新技术趋势',
    tags: ['技术分享', '行业前沿'],
    link: '#'
  },
  {
    date: '2024/03/20 19:00',
    title: '编程竞赛培训',
    description: '算法与数据结构专题培训',
    tags: ['算法', '竞赛'],
    link: '#'
  },
  {
    date: '2024/03/25 7:30-12:00',
    title: '校园网络维护活动',
    description: '为同学们提供网络技术支持',
    tags: ['志愿服务', '技术支持'],
    link: '#'
  },
  {
    date: '2024/03/25 晚上',
    title: '新成员见面会',
    description: '欢迎新成员加入',
    tags: ['社团活动'],
    link: '#'
  }
])

// 滚动到顶部
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

// 反馈功能
const handleFeedback = () => {
  // 这里可以打开反馈表单或跳转到反馈页面
  alert('反馈功能开发中...')
}
</script>

<template>
  <div class="timeline-container">
    <div class="timeline-content">
      <!-- 左侧：活动时间轴 -->
      <div class="timeline-section">
        <div class="timeline-item" v-for="(activity, index) in activities" :key="index">
          <div class="timeline-dot"></div>
          <div class="timeline-card">
            <div class="activity-date">{{ activity.date }}</div>
            <div class="activity-title">
              {{ activity.title }}
              <n-icon size="16" class="link-icon">
                <LinkOutline />
              </n-icon>
            </div>
            <div class="activity-description">{{ activity.description }}</div>
            <div class="activity-tags">
              <span v-for="(tag, idx) in activity.tags" :key="idx" class="tag">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：介绍卡片 -->
      <div class="info-section">
        <div class="info-card">
          <div class="info-illustration">
            <!-- 这里可以放置插图 -->
            <div class="illustration-placeholder">
              <div class="illustration-icon">🌐</div>
            </div>
          </div>
          <h3 class="info-title">SDU-SNA</h3>
          <p class="info-subtitle">开放式的交流平台</p>
          <div class="info-links">
            <a href="#" class="info-link">📱 101简介</a>
            <a href="#" class="info-link">📚 101首部故事</a>
          </div>
        </div>
      </div>
    </div>

    <!-- 右下角按钮 -->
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
  position: relative;
}

.timeline-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 60px;
  align-items: start;
}

/* 左侧时间轴 */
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

.activity-date {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 8px;
}

.activity-title {
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.link-icon {
  color: #667eea;
  cursor: pointer;
}

.activity-description {
  font-size: 0.95rem;
  color: #666;
  margin-bottom: 12px;
  line-height: 1.6;
}

.activity-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  padding: 4px 12px;
  background: #f0f0f0;
  border-radius: 12px;
  font-size: 0.85rem;
  color: #666;
}

/* 右侧信息卡片 */
.info-section {
  position: sticky;
  top: 100px;
}

.info-card {
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.info-illustration {
  margin-bottom: 20px;
}

.illustration-placeholder {
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.illustration-icon {
  font-size: 4rem;
}

.info-title {
  font-size: 1.8rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.info-subtitle {
  font-size: 1rem;
  color: #666;
  margin-bottom: 20px;
}

.info-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-link {
  padding: 12px 20px;
  background: #f5f7fa;
  border-radius: 8px;
  text-decoration: none;
  color: #333;
  font-size: 0.95rem;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-link:hover {
  background: #667eea;
  color: white;
  transform: translateX(4px);
}

/* 右下角按钮 */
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

  .info-section {
    position: static;
  }
}

@media only screen and (max-width: 768px) {
  .timeline-container {
    padding: 40px 15px;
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

  .info-illustration {
    height: 150px;
  }
}
</style>
