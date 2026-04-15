#!/bin/bash

set -e

IMAGE_NAME="draw-app"
CONTAINER_NAME="draw-app"
PORT=${1:-8889}

echo "========================================="
echo "  答辩抽签系统 - Docker 构建部署脚本"
echo "========================================="
echo ""

echo "[1/4] 清理旧容器..."
if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
    docker stop ${CONTAINER_NAME} 2>/dev/null || true
    docker rm ${CONTAINER_NAME} 2>/dev/null || true
    echo "  ✓ 旧容器已清理"
else
    echo "  - 无旧容器需要清理"
fi

echo ""
echo "[2/4] 构建Docker镜像..."
docker build -t ${IMAGE_NAME}:latest .

echo ""
echo "[3/4] 启动容器..."
docker run -d \
    --name ${CONTAINER_NAME} \
    -p ${PORT}:80 \
    --restart unless-stopped \
    ${IMAGE_NAME}:latest

echo ""
echo "[4/4] 验证部署..."
sleep 2

if docker ps --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
    echo "  ✓ 容器运行正常"
else
    echo "  ✗ 容器启动失败，查看日志："
    docker logs ${CONTAINER_NAME}
    exit 1
fi

echo ""
echo "========================================="
echo "  🎉 部署成功！"
echo "  访问地址: http://localhost:${PORT}"
echo "========================================="
