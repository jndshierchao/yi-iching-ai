# 易AI - 智能易经占卜平台

融合千年易经智慧与现代 AI 技术的智能占卜网站。

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-cyan)
![License](https://img.shields.io/badge/License-MIT-green)

## 功能特点

- 🔮 **六爻占卜** - 传统六爻起卦方式，模拟摇铜钱
- 🤖 **AI 解读** - 基于 GPT-4o-mini 的智能卦象解读
- 📖 **六十四卦** - 完整收录易经六十四卦
- 💾 **历史记录** - 保存您的占卜记录

## 技术栈

- **前端**: Next.js 15 + React 18 + TypeScript
- **样式**: Tailwind CSS 4 + Framer Motion
- **AI**: OpenAI GPT-4o-mini
- **数据库**: Supabase (PostgreSQL)
- **部署**: Vercel

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

创建 `.env.local` 文件：

```env
# OpenAI API Key
OPENAI_API_KEY=sk-your-openai-api-key

# Supabase (可选，用于保存历史记录)
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. 启动开发服务器

```bash
npm run dev
```

打开 http://localhost:3000 查看效果。

## 数据库设置

如果使用 Supabase 保存历史记录：

1. 在 Supabase 创建新项目
2. 在 SQL Editor 中运行 `supabase/schema.sql`
3. 复制项目 URL 和 anon key 到环境变量

## 部署到 Vercel

### 方式一：命令行部署

```bash
npm i -g vercel
vercel --prod
```

### 方式二：GitHub 集成

1. 将项目推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 点击 Deploy

## 项目结构

```
src/
├── app/
│   ├── page.tsx          # 主页面
│   ├── layout.tsx        # 布局
│   ├── globals.css       # 全局样式
│   └── api/
│       └── divination/  # 占卜 API
└── lib/
    ├── iching.ts         # 易经数据
    ├── openai.ts         # OpenAI 服务
    └── supabase.ts       # 数据库服务
```

## 成本估算

| 服务 | 方案 | 月费用 |
|------|------|--------|
| Vercel | Hobby | $0 |
| Supabase | Free | $0 |
| OpenAI | GPT-4o-mini | ~$1-5 |

## License

MIT
