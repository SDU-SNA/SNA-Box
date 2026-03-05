<script setup>
import { ref } from 'vue'
import { NForm, NFormItem, NInput, NButton, useMessage } from 'naive-ui'

const message = useMessage()

const formValue = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const handleSubmit = () => {
  // 这里添加表单提交逻辑
  message.success('消息已发送！')
  formValue.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
}
</script>

<template>
  <div class="contact-container">
    <div class="contact-header">
      <h1>联系我们</h1>
      <p>有任何问题或建议，欢迎与我们联系</p>
    </div>

    <div class="contact-content">
      <div class="contact-info">
        <h2>联系方式</h2>
        
        <div class="info-item">
          <div class="info-icon">📧</div>
          <div class="info-text">
            <h3>邮箱</h3>
            <p>contact@example.com</p>
          </div>
        </div>

        <div class="info-item">
          <div class="info-icon">💬</div>
          <div class="info-text">
            <h3>QQ群</h3>
            <p>123456789</p>
          </div>
        </div>

        <div class="info-item">
          <div class="info-icon">📱</div>
          <div class="info-text">
            <h3>微信公众号</h3>
            <p>myorganization</p>
          </div>
        </div>

        <div class="info-item">
          <div class="info-icon">🐙</div>
          <div class="info-text">
            <h3>GitHub</h3>
            <p>github.com/myorg</p>
          </div>
        </div>
      </div>

      <div class="contact-form">
        <h2>发送消息</h2>
        <n-form :model="formValue">
          <n-form-item label="姓名" path="name">
            <n-input v-model:value="formValue.name" placeholder="请输入您的姓名" />
          </n-form-item>
          
          <n-form-item label="邮箱" path="email">
            <n-input v-model:value="formValue.email" placeholder="请输入您的邮箱" />
          </n-form-item>
          
          <n-form-item label="主题" path="subject">
            <n-input v-model:value="formValue.subject" placeholder="请输入主题" />
          </n-form-item>
          
          <n-form-item label="消息" path="message">
            <n-input
              v-model:value="formValue.message"
              type="textarea"
              placeholder="请输入您的消息"
              :rows="6"
            />
          </n-form-item>
          
          <n-button type="primary" @click="handleSubmit" block>
            发送消息
          </n-button>
        </n-form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-container {
  width: 100%;
  min-height: 80vh;
}

.contact-header {
  padding: 60px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.contact-header h1 {
  font-size: 2.5rem;
  margin: 0 0 15px 0;
}

.contact-header p {
  font-size: 1.1rem;
  opacity: 0.9;
}

.contact-content {
  max-width: 1200px;
  margin: 60px auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
}

.contact-info h2,
.contact-form h2 {
  font-size: 1.8rem;
  margin-bottom: 30px;
  color: #333;
}

.info-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 30px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.info-icon {
  font-size: 2.5rem;
  margin-right: 20px;
}

.info-text h3 {
  font-size: 1.2rem;
  margin: 0 0 8px 0;
  color: #333;
}

.info-text p {
  font-size: 1rem;
  margin: 0;
  color: #666;
}

.contact-form {
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

@media only screen and (max-width: 768px) {
  .contact-header h1 {
    font-size: 2rem;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .contact-form {
    padding: 30px 20px;
  }
}
</style>
