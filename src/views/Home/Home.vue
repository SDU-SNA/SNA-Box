<script setup>
import { ref } from 'vue'
import { NSpace, NGrid, NGi, NIcon, NButton } from 'naive-ui'
import Timeline from './components/Timeline.vue'

// 统计数据
const statistics = ref({
  visits: 10000,
  members: 100,
  projects: 50,
  events: 30
})

// 服务卡片数据
const services = [
  {
    id: 1,
    name: '服务1',
    description: '服务描述1',
    icon: '🎯',
    link: 'https://example.com'
  },
  {
    id: 2,
    name: '服务2',
    description: '服务描述2',
    icon: '🚀',
    link: 'https://example.com'
  },
  {
    id: 3,
    name: '服务3',
    description: '服务描述3',
    icon: '💡',
    link: 'https://example.com'
  },
  {
    id: 4,
    name: '服务4',
    description: '服务描述4',
    icon: '🎨',
    link: 'https://example.com'
  },
  {
    id: 5,
    name: '服务5',
    description: '服务描述5',
    icon: '📚',
    link: 'https://example.com'
  },
  {
    id: 6,
    name: '服务6',
    description: '服务描述6',
    icon: '🔧',
    link: 'https://example.com'
  }
]

const jumpTo = (url) => {
  window.open(url)
}
</script>

<template>
  <div class="home-container">
    <!-- Banner区域 -->
    <div class="banner-section">
      <n-space vertical align="center">
        <h1 class="main-title">
          欢迎来到山东大学学生网络协会
        </h1>
        <p class="subtitle">
          连接网络世界，共享技术知识，培养创新人才
        </p>
      </n-space>
    </div>

    <!-- 统计数据区域 -->
    <!-- 暂时隐藏统计数据
    <div class="statistics-section">
      <n-grid cols="2 s:4 l:4" x-gap="20" y-gap="20" item-responsive responsive="screen">
        <n-gi span="1">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-label">累计访问</div>
            <div class="stat-number">{{ statistics.visits }}</div>
            <div class="stat-unit">人</div>
          </div>
        </n-gi>
        
        <n-gi span="1">
          <div class="stat-card">
            <div class="stat-icon">👨‍💻</div>
            <div class="stat-label">成员数量</div>
            <div class="stat-number">{{ statistics.members }}</div>
            <div class="stat-unit">人</div>
          </div>
        </n-gi>
        
        <n-gi span="1">
          <div class="stat-card">
            <div class="stat-icon">📦</div>
            <div class="stat-label">项目总数</div>
            <div class="stat-number">{{ statistics.projects }}</div>
            <div class="stat-unit">个</div>
          </div>
        </n-gi>
        
        <n-gi span="1">
          <div class="stat-card">
            <div class="stat-icon">🎉</div>
            <div class="stat-label">活动次数</div>
            <div class="stat-number">{{ statistics.events }}</div>
            <div class="stat-unit">次</div>
          </div>
        </n-gi>
      </n-grid>
    </div>
    -->

    <!-- 服务卡片区域 -->
    <!-- 暂时隐藏服务卡片
    <div class="services-section">
      <h2 class="section-title">我们的服务</h2>
      <n-grid cols="2 m:3 l:6" x-gap="26" y-gap="26" item-responsive responsive="screen">
        <n-gi v-for="service in services" :key="service.id" span="1">
          <div class="service-card" @click="jumpTo(service.link)">
            <div class="service-icon">{{ service.icon }}</div>
            <div class="service-name">{{ service.name }}</div>
            <div class="service-description">{{ service.description }}</div>
          </div>
        </n-gi>
      </n-grid>
    </div>
    -->

    <!-- 活动时间轴区域 -->
    <Timeline />
  </div>
</template>

<style scoped>
.home-container {
  width: 100%;
  min-height: 80vh;
}

/* Banner区域 */
.banner-section {
  padding: 80px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.main-title {
  font-size: 3rem;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.subtitle {
  font-size: 1.2rem;
  margin-top: 20px;
  opacity: 0.9;
}

/* 统计数据区域 */
.statistics-section {
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 20px;
}

.stat-card {
  padding: 30px 20px;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 1rem;
  color: #666;
  margin-bottom: 10px;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 5px;
}

.stat-unit {
  font-size: 0.9rem;
  color: #999;
}

/* 服务区域 */
.services-section {
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 20px;
}

.section-title {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 40px;
  color: #333;
}

.service-card {
  padding: 30px 20px;
  text-align: center;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  height: 100%;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.service-icon {
  font-size: 4rem;
  margin-bottom: 15px;
}

.service-name {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.service-description {
  font-size: 0.95rem;
  color: #666;
}

/* 响应式 */
@media only screen and (max-width: 768px) {
  .main-title {
    font-size: 2rem;
  }
  
  .subtitle {
    font-size: 1rem;
  }
  
  .banner-section {
    padding: 60px 20px;
  }
  
  .stat-number {
    font-size: 2rem;
  }
  
  .service-icon {
    font-size: 3rem;
  }
}
</style>
