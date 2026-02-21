# 🎬 内容管道管理工具

一个使用 Next.js 14 和 Convex 构建的完整内容创作管道管理系统，跟踪内容从创意到发布的全流程。

## ✨ 功能特性

### 📊 完整的内容管道

**6个创作阶段**：
- 💡 **创意** - 捕捉灵感，记录初步想法
- 📝 **脚本** - 编写完整脚本和内容大纲
- 🎬 **制作** - 拍摄、录制或制作阶段
- ✨ **后期** - 剪辑、调色、后期制作
- 👀 **审核** - 内容审核和质量检查
- ✅ **已发布** - 发布到各个平台

### 🎯 核心功能

- **项目管理** - 创建、编辑、删除内容项目
- **阶段跟踪** - 清晰展示每个项目所处的创作阶段
- **任务分配** - 明确每个项目由斌哥还是约书亚负责
- **优先级系统** - 低/中/高优先级，用颜色区分
- **详细内容** - 支持完整脚本和详细描述
- **图片附件** - 支持添加参考图、素材等（预留功能）
- **实时更新** - 使用 Convex 实时同步数据

### 🎨 界面特色

- 📱 **响应式设计** - 完美适配各种设备
- 🎭 **看板视图** - 6列看板，直观展示各阶段项目
- 🌈 **渐变配色** - 紫色到粉色渐变主题
- ⚡ **快速操作** - 一键移动项目到不同阶段
- 📖 **详情弹窗** - 点击卡片查看完整内容

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn
- Convex 账号（免费）

### 安装步骤

1. **进入项目目录**
```bash
cd /mnt/data/opencode-work/content-pipeline
```

2. **安装依赖**
```bash
npm install
```

3. **配置 Convex**（可选，用于实时功能）
```bash
npx convex login
npx convex dev
```

4. **启动开发服务器**
```bash
npm run dev
```

5. **打开浏览器**
访问 http://localhost:3000

## 📦 技术栈

- **Next.js 14** - React 框架，App Router
- **Convex** - 实时数据库
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **React Hooks** - 状态管理

## 📝 数据模型

```typescript
{
  title: string;        // 项目标题
  description: string;  // 项目描述
  stage: "idea" | "script" | "production" | "post-production" | "review" | "published";
  content?: string;    // 详细内容（脚本等）
  images?: string[];   // 图片URL数组
  assignedTo: "斌哥" | "约书亚";
  priority: "low" | "medium" | "high";
  createdAt: number;
  updatedAt: number;
  publishedAt?: number;
}
```

## 🎯 使用说明

### 创建项目

1. 点击右上角"➕ 新建项目"按钮
2. 填写项目信息：
   - 项目标题（必填）
   - 项目描述（必填）
   - 详细内容（脚本、创意详情等）
   - 分配给（斌哥/约书亚）
   - 优先级（低/中/高）
   - 初始阶段
3. 点击"创建项目"

### 查看项目详情

- 点击任意项目卡片
- 在弹窗中查看完整内容
- 查看附件图片（如果有的话）

### 移动项目阶段

**方式1：详情弹窗**
- 打开项目详情
- 点击"移动到下一阶段"下的目标阶段按钮

**方式2：快捷操作**（即将推出）
- 直接拖拽到目标列

### 删除项目

- 点击项目卡片右上角的 🗑️ 按钮

## 🔄 实时功能

当前版本使用模拟数据。要启用实时功能：

1. 注册 Convex 账号：https://www.convex.dev
2. 运行 `npx convex login`
3. 运行 `npx convex dev`
4. 替换 `app/page.tsx` 中的模拟数据为真实的 Convex 查询
5. 所有项目更新会实时同步到所有客户端

## 📂 项目结构

```
content-pipeline/
├── app/
│   ├── page.tsx         # 主页面（看板UI）
│   ├── layout.tsx       # 布局
│   └── globals.css      # 全局样式
├── convex/
│   ├── schema.ts        # 数据模型
│   ├── projects.ts      # 项目函数（CRUD）
│   └── config.json      # Convex 配置
├── public/              # 静态资源
└── README.md           # 项目文档
```

## 🎨 自定义

### 修改阶段

编辑 `convex/schema.ts` 和 `app/page.tsx` 中的 `STAGES` 数组。

### 修改优先级

编辑 `convex/schema.ts` 和 `app/page.tsx` 中的 `PRIORITIES` 数组。

### 修改分配人

编辑 `convex/schema.ts` 和 `app/page.tsx` 中的 `ASSIGNEES` 数组。

## 🚀 部署

### Vercel 部署（推荐）

1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量
4. 部署完成

### 其他平台

支持任何支持 Next.js 的平台（Netlify、Railway等）

## 📈 未来计划

- [ ] 启用 Convex 实时数据
- [ ] 拖放功能（react-beautiful-dnd）
- [ ] 图片上传功能
- [ ] 评论和协作
- [ ] 通知提醒
- [ ] 数据统计和报表
- [ ] 导出功能
- [ ] 深色模式
- [ ] 搜索和过滤
- [ ] 标签系统

## 📄 许可证

MIT License - 自由使用和修改

---

**让内容创作更高效！** 🎬✨
