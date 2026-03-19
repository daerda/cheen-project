# Personal Homepage - Nuxt 3 版本

## 改造说明

已将项目从 Vue 3 + Vite 迁移到 Nuxt 3 框架。

## 目录结构变化

```
apps/personal-homepage/
├── app.vue              # 应用入口（原 src/App.vue）
├── nuxt.config.ts       # Nuxt 配置文件
├── pages/               # 文件系统路由（原 src/views/）
│   ├── index.vue        # 首页（对应 /）
│   ├── about.vue        # 关于页（对应 /about）
│   ├── projects.vue     # 项目页（对应 /projects）
│   ├── tilt.vue         # 3D效果页（对应 /tilt）
│   └── contact.vue      # 联系页（对应 /contact）
├── components/          # 组件（自动导入）
│   ├── HelloSection.vue
│   └── SkillCard.vue
├── assets/              # 静态资源
│   └── style.css
├── package.json         # 依赖更新
└── vitest.config.ts     # 测试配置
```

## 主要变更

### 1. 路由系统
- 从 `vue-router` 的手动配置改为 **文件系统路由**
- 删除 `src/router/index.ts`
- 页面组件放在 `pages/` 目录，自动根据文件名生成路由

### 2. 组件导入
- Nuxt 自动导入 `components/` 目录下的组件
- 无需手动 `import` 本地组件

### 3. Vue API 自动导入
- `ref`, `computed`, `onMounted` 等自动导入，无需 `import`
- `useRoute`, `useRouter` 改为 Nuxt 版本，自动导入

### 4. 导航
- 模板中使用 `<NuxtLink>` 替代 `<router-link>`
- 脚本中使用 `navigateTo()` 替代 `router.push()`

### 5. 样式配置
- 全局 CSS 在 `nuxt.config.ts` 的 `css` 数组中配置
- 无需在入口文件中导入

### 6. 环境变量
- 从 `VITE_` 前缀改为 `NUXT_PUBLIC_` 前缀
- 运行时配置通过 `runtimeConfig` 管理

## 常用命令

```bash
# 进入项目目录
cd cheen-project/apps/personal-homepage

# 安装依赖
pnpm install

# 开发模式
pnpm dev
# 或从根目录运行
pnpm dev:homepage

# 构建
pnpm build

# 生成静态站点
pnpm generate

# 预览
pnpm preview

# 测试
pnpm test:unit
```

## 开发服务器

- 默认地址：`http://localhost:3000`
- 端口可在 `nuxt.config.ts` 中配置

## 了解更多

- [Nuxt 3 文档](https://nuxt.com/docs)
- [Nuxt 3 路由](https://nuxt.com/docs/getting-started/routing)
- [Nuxt 3 自动导入](https://nuxt.com/docs/guide/concepts/auto-imports)
