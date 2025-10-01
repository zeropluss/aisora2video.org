# AISora2Video - The Sora Prompt Authority

专业Sora提示词数据库，80%+成功率保证，真实测试验证，结构化标准。

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本
```bash
npm run build
```

## 📁 项目结构

```
aisora2video/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 全局布局
│   ├── prompts/           # 提示词相关页面
│   ├── about/             # 关于页面
│   └── guide/             # 使用指南
├── components/            # React组件
│   ├── Header.tsx         # 导航栏
│   ├── Footer.tsx         # 页脚
│   ├── PromptCard.tsx     # 提示词卡片
│   └── CopyButton.tsx     # 复制按钮
├── data/                  # 数据文件
│   ├── prompts/           # 提示词JSON数据
│   └── categories.json    # 分类数据
├── lib/                   # 工具函数
│   ├── prompts.ts         # 提示词读取逻辑
│   └── types.ts           # TypeScript类型定义
└── public/                # 静态资源
    └── images/            # 图片资源
```

## 🎯 核心功能

- ✅ **真实测试数据** - 每个提示词10+次测试验证
- ✅ **结构化提示词** - AI可理解的标准格式
- ✅ **广泛行业覆盖** - 12大行业100+场景
- ✅ **多语言支持** - 中英文双语
- ✅ **响应式设计** - 完美适配移动端
- ✅ **SEO优化** - 搜索引擎友好

## 📊 提示词数据结构

每个提示词包含以下信息：

- **基本信息**: 标题、描述、分类、标签
- **结构化模板**: 8要素分解（主体、动作、环境等）
- **完整提示词**: 合并后的自然语言版本
- **测试数据**: 成功率、测试次数、失败分析
- **参数建议**: 最佳分辨率、时长、风格
- **媒体资源**: 缩略图、案例视频
- **优化建议**: 使用技巧和注意事项

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **数据**: JSON文件存储
- **部署**: Vercel (推荐)

## 📝 添加新提示词

1. 在 `data/prompts/` 目录创建新的JSON文件
2. 按照现有格式填写所有必需字段
3. 确保包含真实的测试数据
4. 添加案例视频和缩略图
5. 更新分类数据（如需要）

## 🚀 部署

### Vercel部署（推荐）

1. 将代码推送到GitHub
2. 连接Vercel账号
3. 导入项目
4. 配置域名（可选）
5. 自动部署完成

### 其他平台

项目支持静态导出，可以部署到任何静态网站托管服务：

```bash
npm run build
```

构建文件在 `out/` 目录中。

## 📈 开发计划

### Phase 1 (MVP) - 已完成
- [x] 基础网站结构
- [x] 提示词库展示
- [x] 详情页面
- [x] 搜索和筛选
- [x] 响应式设计

### Phase 2 (计划中)
- [ ] 用户系统
- [ ] 收藏功能
- [ ] 付费订阅
- [ ] 高级筛选
- [ ] 博客系统

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

## 📧 联系我们

- 邮箱: contact@aisora2video.org
- 网站: aisora2video.org

