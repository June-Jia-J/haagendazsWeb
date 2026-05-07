# 哈根达斯官网

Vue 3 纯前端项目，主要功能：**生日派对预订**、**专卖店查询**。支持 Docker Compose 一键启动。

## 修订历史

| 版本 | 日期       | 作者                 | 修订说明 |
|------|------------|----------------------|----------|
| v1   | 2026-02-11 | jiajing(jiajing@163.com) | 初版 README |
| v2   | 2026-02-11 | jiajing(jiajing@163.com) | 参考模板重写结构，补充功能/结构/Docker 说明 |
| v3   | 2026-02-11 | jiajing(jiajing@163.com) | 统一本地开发与 Docker 端口为 5174 |

## 🛠️ 技术栈

- **Frontend**: Vue 3 + Vite + Pinia + Vue Router + Element Plus + SCSS
- **部署**: Docker + Docker Compose（Nginx 静态托管）
- **语言**: 中文

## 🚀 快速启动 (Docker)

1. 确保 Docker Desktop 已运行
2. 在根目录执行：`docker compose up --build`
3. 浏览器访问前端：`http://localhost:5174`

## 🔗 服务地址 (Services)

| 服务 | 地址 |
|------|------|
| 前端 | `http://localhost:5174` |

## 🧪 测试账号

本项目为纯前端演示项目，**无需登录账号**。

## 🗃️ 功能介绍

### 核心功能

1. **生日派对预订**
   - 表单字段：联系人姓名、联系电话、派对日期、派对人数、选择门店、备注
   - 前端校验与友好提示（中文）
   - 提交 loading 与成功/失败提示

2. **专卖店查询**
   - 按城市/区域/关键词筛选门店
   - 门店列表展示：店名、地址、电话
   - 点击查看门店详情（抽屉）

### 体验与规范

- **现代官网风格 UI**：统一留白、圆角、阴影层次、Hover/Active 反馈
- **移动端适配**：表单与筛选项小屏同宽、可点击区域合理，避免横向滚动
- **前端路由**：Nginx 配置 SPA 回退，支持刷新不 404

## 📁 项目结构

```
haagendazs-web-2492/
├── docker-compose.yml
├── Dockerfile
├── nginx.conf
├── public/
│   └── images/                 # 本地图片资源（按 doc 提示词生成后放入）
├── src/
│   ├── api/                    # 静态数据/接口封装（预留后续接后端）
│   ├── components/
│   │   └── layout/             # Header/Footer
│   ├── constants/              # 图片路径与占位名称配置
│   ├── router/                 # 路由
│   ├── stores/                 # Pinia 状态管理
│   ├── styles/                 # 全局样式与设计令牌
│   ├── utils/                  # 校验等工具
│   └── views/                  # 页面（首页/预订/查询）
└── doc/                        # 需求/设计/任务清单/图片提示词等文档
```

## 🔧 开发环境

### 本地开发

```bash
npm install
npm run dev
```

启动后访问：`http://localhost:5174`（已在 `vite.config.ts` 固定端口，端口被占用会直接报错）。

### 构建

```bash
npm run build
```

产物在 `dist/`。

## 🐳 Docker 配置

- **对外端口**：`5174`（宿主机） → `80`（容器 Nginx）
- **SPA 路由**：`nginx.conf` 已配置 `try_files $uri $uri/ /index.html;`
- **构建方式**：Dockerfile 多阶段构建，容器内执行 `npm ci` + `npm run build`，运行阶段由 Nginx 托管静态文件

---

**项目作者**: jiajing(jiajing@163.com)  
**最后更新**: 2026-02-11
