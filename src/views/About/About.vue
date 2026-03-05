<script setup>
import { NSpace, NGrid, NGi } from 'naive-ui'
</script>

<template>
  <div class="about-container">
    <div class="about-header">
      <h1>关于我们</h1>
      <p>了解SDU-SNA的故事、使命和团队</p>
    </div>

    <div class="about-content">
      <!-- 组织介绍 -->
      <section class="section">
        <h2>协会简介</h2>
        <p>
          山东大学学生网络协会（SDU-SNA）成立于XXXX年，是一个致力于网络技术学习、交流和实践的学生组织。
          我们为对网络技术、编程开发、信息安全等领域感兴趣的同学提供学习平台和实践机会。
        </p>
      </section>

      <!-- 使命愿景 -->
      <section class="section">
        <h2>使命与愿景</h2>
        <n-grid cols="1 s:2 l:2" x-gap="30" y-gap="30">
          <n-gi>
            <div class="mission-card">
              <h3>🎯 我们的使命</h3>
              <p>描述组织的使命</p>
            </div>
          </n-gi>
          <n-gi>
            <div class="mission-card">
              <h3>🌟 我们的愿景</h3>
              <p>描述组织的愿景</p>
            </div>
          </n-gi>
        </n-grid>
      </section>

      <!-- 团队成员 -->
      <section class="section">
        <h2>核心团队</h2>
        <n-grid cols="2 s:3 l:4" x-gap="20" y-gap="20">
          <n-gi v-for="i in 8" :key="i">
            <div class="member-card">
              <div class="member-avatar">👤</div>
              <div class="member-name">成员{{ i }}</div>
              <div class="member-role">职位</div>
            </div>
          </n-gi>
        </n-grid>
      </section>

      <!-- 发展历程 -->
      <section class="section">
        <h2>发展历程</h2>
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h3>2024年</h3>
              <p>重要事件描述</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h3>2023年</h3>
              <p>重要事件描述</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <h3>2022年</h3>
              <p>重要事件描述</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about-container {
  width: 100%;
  min-height: 80vh;
}

.about-header {
  padding: 60px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.about-header h1 {
  font-size: 2.5rem;
  margin: 0 0 15px 0;
}

.about-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.about-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.section {
  margin-bottom: 60px;
}

.section h2 {
  font-size: 2rem;
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

.section p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #666;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.mission-card {
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.mission-card h3 {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #333;
}

.mission-card p {
  color: #666;
}

.member-card {
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: all 0.3s;
}

.member-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.member-avatar {
  font-size: 3rem;
  margin-bottom: 10px;
}

.member-name {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 5px;
  color: #333;
}

.member-role {
  font-size: 0.9rem;
  color: #999;
}

.timeline {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  padding-left: 40px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e0e0e0;
}

.timeline-item {
  position: relative;
  margin-bottom: 40px;
}

.timeline-dot {
  position: absolute;
  left: -34px;
  top: 5px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #667eea;
  border: 3px solid white;
  box-shadow: 0 0 0 2px #667eea;
}

.timeline-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.timeline-content h3 {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #333;
}

.timeline-content p {
  font-size: 1rem;
  color: #666;
  text-align: left;
}

@media only screen and (max-width: 768px) {
  .about-header h1 {
    font-size: 2rem;
  }
  
  .section h2 {
    font-size: 1.5rem;
  }
}
</style>
