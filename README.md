# 🎓 答辩抽签系统

一个酷炫的答辩抽签程序，支持导入队伍表格，按分组随机抽出指定数量的答辩代表。

## ✨ 功能特性

- 📂 **表格导入** — 支持 Excel（.xlsx/.xls）和 CSV 文件导入队伍数据
- 🎯 **分组抽签** — 按分组随机抽取指定数量的答辩代表
- 🎬 **动画效果** — 抽签过程带有流畅的动画展示
- 📋 **结果复制** — 一键复制抽签结果到剪贴板
- 🐳 **Docker 部署** — 支持一键 Docker 容器化部署

## 📥 数据格式

导入的表格需包含两列：**队伍编号** 和 **分组编号**。

示例 CSV：

```csv
队伍编号,分组编号
01,1
02,1
03,1
04,1
05,1
06,2
07,2
08,2
09,2
10,2
```

项目内置了示例数据文件 `public/示例数据.csv`，可直接使用。

## 🚀 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

### Docker 部署

**方式一：一键部署脚本（推荐）**

```bash
# 默认端口 8889
./deploy.sh

# 自定义端口
./deploy.sh 9000
```

**方式二：Docker Compose**

```bash
docker compose up -d --build
```

**方式三：手动 Docker 命令**

```bash
docker build -t draw-app .
docker run -d --name draw-app -p 8889:80 draw-app
```

部署完成后访问 http://localhost:8889

## 🛠️ 技术栈

| 技术 | 说明 |
|------|------|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite 6 | 构建工具 |
| xlsx | Excel/CSV 文件解析 |
| Nginx | 生产环境静态资源服务 |
| Docker | 容器化部署 |

## 📁 项目结构

```
src/
├── components/
│   ├── Background/       # 粒子动画背景
│   ├── DrawButton/       # 抽签按钮
│   ├── FileImport/       # 文件导入组件
│   ├── GroupCard/        # 分组结果卡片
│   └── TeamBadge/        # 队伍标签
├── hooks/
│   └── useDraw.ts        # 抽签核心逻辑 Hook
├── types/
│   └── index.ts          # TypeScript 类型定义
├── utils/
│   └── draw.ts           # 文件解析与抽签工具函数
├── App.tsx               # 主应用组件
├── App.css               # 主应用样式
├── main.tsx              # 入口文件
└── index.css             # 全局样式
```

## 📖 使用说明

1. **导入数据** — 点击上传区域或拖拽 Excel/CSV 文件，表格需包含「队伍编号」和「分组编号」两列
2. **设置抽签数量** — 输入每组需要抽出的答辩代表数量 X
3. **开始抽签** — 点击「开始抽签」按钮，系统将逐组进行随机抽取并展示动画
4. **查看结果** — 抽签完成后，每组卡片会高亮显示被抽中的队伍
5. **复制结果** — 点击「复制结果」按钮，将抽签结果复制到剪贴板
6. **重新抽签** — 点击「重新抽签」保留当前数据重新抽取，或点击「重置」清除所有数据

## 📄 License

MIT
