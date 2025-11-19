#!/bin/bash

# ===================================
# Script Deploy Backend to AWS EC2
# ===================================

set -e

echo "🚀 Fashion Store - Backend Deployment Script"
echo "=============================================="

# Configuration
EC2_HOST=""  # Ví dụ: ec2-xx-xx-xx-xx.compute-1.amazonaws.com
EC2_USER="ubuntu"
EC2_KEY_PATH=""  # Ví dụ: ~/fashionstore-key.pem
BACKEND_DIR="backend"
SERVICE_NAME="fashionstore"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check configuration
if [ -z "$EC2_HOST" ]; then
    echo -e "${YELLOW}⚠️  Cảnh báo: Bạn chưa cấu hình EC2_HOST${NC}"
    read -p "Nhập EC2 host (ví dụ: ec2-xx-xx-xx-xx.compute-1.amazonaws.com): " EC2_HOST
fi

if [ -z "$EC2_KEY_PATH" ]; then
    echo -e "${YELLOW}⚠️  Cảnh báo: Bạn chưa cấu hình EC2_KEY_PATH${NC}"
    read -p "Nhập đường dẫn đến file .pem key: " EC2_KEY_PATH
fi

# Check if key file exists
if [ ! -f "$EC2_KEY_PATH" ]; then
    echo -e "${RED}❌ Không tìm thấy key file: ${EC2_KEY_PATH}${NC}"
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo -e "${RED}❌ Maven chưa được cài đặt!${NC}"
    echo "Cài đặt: https://maven.apache.org/install.html"
    exit 1
fi

# Navigate to backend directory
if [ ! -d "$BACKEND_DIR" ]; then
    echo -e "${RED}❌ Không tìm thấy folder backend${NC}"
    exit 1
fi

cd $BACKEND_DIR

# Build with Maven
echo ""
echo "🔨 Building backend with Maven..."
mvn clean package -DskipTests

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build thất bại!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build thành công!${NC}"

# Find JAR file
JAR_FILE=$(find target -name "*.jar" -not -name "*-sources.jar" -not -name "*-javadoc.jar" | head -n 1)

if [ -z "$JAR_FILE" ]; then
    echo -e "${RED}❌ Không tìm thấy JAR file!${NC}"
    exit 1
fi

echo "📦 JAR file: $JAR_FILE"

# Upload to EC2
echo ""
echo "☁️  Đang upload lên EC2..."
scp -i "$EC2_KEY_PATH" \
    $JAR_FILE \
    ${EC2_USER}@${EC2_HOST}:~/${BACKEND_DIR}/target/

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Upload thất bại!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Upload thành công!${NC}"

# Restart service on EC2
echo ""
echo "🔄 Restarting service on EC2..."
ssh -i "$EC2_KEY_PATH" ${EC2_USER}@${EC2_HOST} << EOF
    sudo systemctl restart ${SERVICE_NAME}
    echo "⏳ Đợi service khởi động..."
    sleep 5
    sudo systemctl status ${SERVICE_NAME} --no-pager
EOF

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Service đã được restart!${NC}"
else
    echo -e "${RED}❌ Restart service thất bại!${NC}"
    exit 1
fi

# Test API
echo ""
echo "🧪 Testing API endpoint..."
API_URL="http://${EC2_HOST}/api/products"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" $API_URL)

if [ "$RESPONSE" == "200" ]; then
    echo -e "${GREEN}✅ API đang hoạt động!${NC}"
else
    echo -e "${YELLOW}⚠️  API response code: ${RESPONSE}${NC}"
fi

# Complete
echo ""
echo "=============================================="
echo -e "${GREEN}🎉 Deploy hoàn thành!${NC}"
echo "=============================================="
echo ""
echo "Backend URL: http://${EC2_HOST}"
echo "API Endpoint: http://${EC2_HOST}/api"
echo ""
echo "Xem logs:"
echo "  ssh -i ${EC2_KEY_PATH} ${EC2_USER}@${EC2_HOST}"
echo "  sudo journalctl -u ${SERVICE_NAME} -f"
echo ""
echo "=============================================="

cd ..



