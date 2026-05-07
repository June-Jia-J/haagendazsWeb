# ========== 构建阶段 ==========
FROM node:20-alpine AS builder
WORKDIR /app

# 使用国内镜像加速
RUN npm config set registry https://registry.npmmirror.com

# 依赖安装（仅 package.json，使用 npm install）
COPY package.json ./
RUN npm install

# 源码与构建
COPY . .
RUN npm run build

# ========== 运行阶段 ==========
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
