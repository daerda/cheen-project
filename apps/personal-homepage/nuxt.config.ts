// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },
  
  // 模块
  modules: [],
  
  // 运行时配置（环境变量）
  runtimeConfig: {
    public: {
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL || '/'
    }
  },
  
  // CSS 配置（只包含本地资源，monorepo 包中的 CSS 在 app.vue 中导入）
  css: [
    '~/assets/style.css'
  ],
  
  // Vite 配置
  vite: {
    resolve: {
      alias: {
        '@cheen/shared': '../../packages/shared'
      }
    }
  },
  
  // 应用配置
  app: {
    baseURL: process.env.NODE_ENV === 'production' ? '/cheen-project/' : '/',
    head: {
      title: 'Cheen - 个人主页',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Cheen 的个人主页 - 全栈开发者' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  
  // Nitro 配置（服务端）
  nitro: {
    output: {
      dir: '.output'
    }
  },
  
  // TypeScript 配置
  typescript: {
    typeCheck: false
  },
  
  // 组件自动导入
  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ],
  
  // 开发服务器配置
  devServer: {
    host: 'localhost',
    port: 3000
  }
})
