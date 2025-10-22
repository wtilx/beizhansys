<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> new-branch-name
# 北展律所后台管理系统

基于 Vite + Vue 3 + Element Plus 构建的律师事务所后台管理系统。

## 功能特性

- 🔐 用户登录认证
- 📊 数据概览仪表板
- 📝 北展洞察管理（文章/博客）
- 👥 律师团队管理
- 💼 成功案例管理
- 📰 资讯滚动条管理
- 📋 求职申请管理
- ⚙️ 系统设置

## 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **UI 组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router
- **语言**: JavaScript (无 TypeScript)
- **样式**: 原生 CSS (无 Tailwind)

## 快速开始

### 安装依赖

\`\`\`bash
npm install
\`\`\`

### 开发模式

\`\`\`bash
npm run dev
\`\`\`

访问 http://localhost:3000

### 构建生产版本

\`\`\`bash
npm run build
\`\`\`

### 预览生产版本

\`\`\`bash
npm run preview
\`\`\`

## 默认登录信息

- **用户名**: admin
- **密码**: admin123

## 项目结构

\`\`\`
src/
├── layouts/          # 布局组件
│   └── MainLayout.vue
├── views/            # 页面组件
│   ├── Login.vue
│   ├── Dashboard.vue
│   ├── Insights.vue
│   ├── Team.vue
│   ├── Cases.vue
│   ├── News.vue
│   ├── Applications.vue
│   └── Settings.vue
├── stores/           # Pinia 状态管理
│   ├── auth.js
│   ├── insights.js
│   ├── team.js
│   └── cases.js
├── router/           # 路由配置
│   └── index.js
├── App.vue           # 根组件
├── main.js           # 入口文件
└── style.css         # 全局样式
\`\`\`

## 关于 Lint 警告

如果您看到 `useHookAtTopLevel` 相关的 lint 警告，这些是**误报**。这是因为 linter 错误地将 Vue 3 的模板语法（如 `v-model`、`:prop` 等）识别为 React hooks。这些警告不会影响代码的正常运行。

Vue 3 的以下语法是完全正确的：
- `v-model="variable"` - Vue 双向绑定
- `:prop="value"` - Vue 属性绑定
- `<el-icon>` - Element Plus 组件

代码可以正常运行，请忽略这些误报警告。

## 功能说明

### 数据概览
显示系统核心数据统计，包括洞察文章数、团队成员数、成功案例数和总浏览量。

### 北展洞察
管理法律洞察文章，支持添加、编辑、删除和搜索功能。

### 律师团队
管理律师团队成员信息，包括姓名、职位、专业领域、联系方式等。

### 成功案例
管理律所成功案例，展示专业能力和业绩。

### 资讯管理
管理网站首页滚动资讯条的内容。

### 求职申请
查看和处理求职申请，支持通过/拒绝操作。

### 系统设置
配置律所基本信息、关于我们和 SEO 设置。

## 开发说明

- 所有数据目前存储在前端状态管理中（Pinia）
- 生产环境需要对接后端 API
- 建议添加数据持久化（localStorage 或后端数据库）
- 可根据需求扩展更多功能模块

## License

MIT
<<<<<<< HEAD
=======
=======
# beizhansys
>>>>>>> main
>>>>>>> new-branch-name
