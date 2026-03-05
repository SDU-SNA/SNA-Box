<script setup>
import { NGrid, NGi } from 'naive-ui'

const services = [
  {
    id: 1,
    name: '服务项目1',
    icon: '🎯',
    description: '这是服务项目1的详细描述，可以介绍服务的特点、优势等。',
    features: ['特点1', '特点2', '特点3']
  },
  {
    id: 2,
    name: '服务项目2',
    icon: '🚀',
    description: '这是服务项目2的详细描述，可以介绍服务的特点、优势等。',
    features: ['特点1', '特点2', '特点3']
  },
  {
    id: 3,
    name: '服务项目3',
    icon: '💡',
    description: '这是服务项目3的详细描述，可以介绍服务的特点、优势等。',
    features: ['特点1', '特点2', '特点3']
  },
  {
    id: 4,
    name: '服务项目4',
    icon: '🎨',
    description: '这是服务项目4的详细描述，可以介绍服务的特点、优势等。',
    features: ['特点1', '特点2', '特点3']
  }
]
</script>

<template>
  <div class="services-container">
    <div class="services-header">
      <h1>服务项目</h1>
      <p>SDU-SNA提供的专业服务</p>
    </div>

    <div class="services-content">
      <n-grid cols="1 s:2 l:2" x-gap="30" y-gap="30">
        <n-gi v-for="service in services" :key="service.id">
          <div class="service-detail-card">
            <div class="service-icon-large">{{ service.icon }}</div>
            <h3>{{ service.name }}</h3>
            <p class="service-desc">{{ service.description }}</p>
            <div class="service-features">
              <div v-for="(feature, index) in service.features" :key="index" class="feature-item">
                ✓ {{ feature }}
              </div>
            </div>
          </div>
        </n-gi>
      </n-grid>
    </div>
  </div>
</template>

<style scoped>
.services-container {
  width: 100%;
  min-height: 80vh;
}

.services-header {
  padding: 60px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.services-header h1 {
  font-size: 2.5rem;
  margin: 0 0 15px 0;
}

.services-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.services-content {
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 20px;
}

.service-detail-card {
  padding: 40px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
  height: 100%;
}

.service-detail-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
}

.service-icon-large {
  font-size: 4rem;
  margin-bottom: 20px;
  text-align: center;
}

.service-detail-card h3 {
  font-size: 1.8rem;
  margin-bottom: 15px;
  color: #333;
  text-align: center;
}

.service-desc {
  font-size: 1rem;
  line-height: 1.8;
  color: #666;
  margin-bottom: 25px;
  text-align: center;
}

.service-features {
  border-top: 1px solid #e0e0e0;
  padding-top: 20px;
}

.feature-item {
  padding: 10px 0;
  color: #555;
  font-size: 1rem;
}

@media only screen and (max-width: 768px) {
  .services-header h1 {
    font-size: 2rem;
  }
  
  .service-detail-card {
    padding: 30px 20px;
  }
}
</style>
