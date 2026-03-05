# SDU-SNA 网站

山东大学学生网络协会官方网站。

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 🌐 部署

本项目使用GitHub Actions自动部署到GitHub Pages。

### 配置步骤

1. 在GitHub仓库设置中启用GitHub Pages
   - 进入 Settings > Pages
   - Source选择 "GitHub Actions"

2. 推送代码到main分支
   ```bash
   git push origin main
   ```

3. GitHub Actions会自动构建并部署
   - 查看部署状态：Actions标签页
   - 访问地址：`https://your-username.github.io/SDU-SNA/`

### 本地部署测试

使用gh-pages手动部署：
```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```

## 📁 项目结构

```
sdu-sna-website/
├── public/              # 静态资源
├── src/
│   ├── assets/         # 资源文件
│   ├── components/     # 全局组件
│   │   ├── Header.vue  # 页眉
│   │   └── Footer.vue  # 页脚
│   ├── router/         # 路由配置
│   │   └── main.js
│   ├── views/          # 页面组件
│   │   ├── Home/       # 首页
│   │   ├── About/      # 关于我们
│   │   ├── Services/   # 服务项目
│   │   └── Contact/    # 联系我们
│   ├── App.vue         # 根组件
│   ├── main.js         # 入口文件
│   └── style.css       # 全局样式
├── index.html          # HTML模板
├── package.json        # 项目配置
└── vite.config.js      # Vite配置
```

## 🎨 技术栈

- **Vue 3** - 渐进式JavaScript框架
- **Vite** - 下一代前端构建工具
- **Vue Router** - 官方路由管理器
- **Vuex** - 状态管理
- **Naive UI** - Vue 3组件库
- **Axios** - HTTP客户端
- **Clipboard.js** - 剪贴板操作

## 📝 定制指南

### 1. 修改基本信息

#### 网站标题和图标
编辑 `index.html`:
```html
<title>你的组织名称</title>
<link rel="icon" href="/your-favicon.ico" />
```

#### 组织信息
编辑 `src/components/Footer.vue` 修改：
- 组织名称（中英文）
- 联系方式（QQ、微信、GitHub等）
- 版权信息

编辑 `src/components/Header.vue` 修改：
- Logo和组织名称
- 导航菜单

### 2. 修改页面内容

#### 首页 (src/views/Home/Home.vue)
- Banner标题和副标题
- 统计数据
- 服务卡片

#### 关于我们 (src/views/About/About.vue)
- 组织简介
- 使命愿景
- 团队成员
- 发展历程

#### 服务项目 (src/views/Services/Services.vue)
- 服务列表
- 服务详情

#### 联系我们 (src/views/Contact/Contact.vue)
- 联系方式
- 联系表单

### 3. 修改样式

#### 主题色
编辑 `src/App.vue` 中的 `themeOverrides` 对象

#### 全局样式
编辑 `src/style.css`

#### 组件样式
在各个 `.vue` 文件的 `<style scoped>` 中修改

### 4. 添加新页面

1. 在 `src/views/` 创建新页面目录和组件
2. 在 `src/router/main.js` 添加路由
3. 在 `src/components/Header.vue` 添加导航链接

## 🔧 配置说明

### 路径别名
项目配置了以下路径别名：
- `@` -> `/src`
- `views` -> `/src/views`
- `components` -> `/src/components`

使用示例：
```javascript
import Component from '@/components/Component.vue'
import Home from 'views/Home/Home.vue'
```

### 环境变量
创建 `.env` 文件配置环境变量：
```env
VITE_API_BASE_URL=https://api.example.com
```

## 📦 部署

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
1. 连接GitHub仓库
2. 构建命令: `npm run build`
3. 发布目录: `dist`

### GitHub Pages
```bash
npm install -D gh-pages
npm run build
npx gh-pages -d dist
```

## 📚 参考文档

- [Vue 3 文档](https://cn.vuejs.org/)
- [Vite 文档](https://cn.vitejs.dev/)
- [Naive UI 文档](https://www.naiveui.com/)
- [Vue Router 文档](https://router.vuejs.org/zh/)

## 📄 许可证

MIT License

## 🙏 致谢

本项目基于 [BITNP网站](https://github.com/BITNP/bitnp-website) 搭建。
