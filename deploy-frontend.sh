#!/bin/bash

# ===================================
# Script Deploy Frontend to AWS S3
# ===================================

set -e

echo "🚀 Fashion Store - Frontend Deployment Script"
echo "=============================================="

# Configuration
S3_BUCKET="fashionstore-frontend"  # Thay bằng tên bucket của bạn
CLOUDFRONT_ID=""  # Thay bằng CloudFront Distribution ID (nếu có)
API_URL=""  # Thay bằng EC2 backend URL

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI chưa được cài đặt!${NC}"
    echo "Cài đặt: https://aws.amazon.com/cli/"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm chưa được cài đặt!${NC}"
    exit 1
fi

# Validate configuration
if [ "$S3_BUCKET" == "fashionstore-frontend" ]; then
    echo -e "${YELLOW}⚠️  Cảnh báo: Bạn chưa cấu hình S3_BUCKET trong script${NC}"
    read -p "Nhập tên S3 bucket: " S3_BUCKET
fi

if [ -z "$API_URL" ]; then
    echo -e "${YELLOW}⚠️  Cảnh báo: Bạn chưa cấu hình API_URL${NC}"
    read -p "Nhập Backend API URL (ví dụ: http://ec2-xx-xx-xx-xx.compute-1.amazonaws.com): " API_URL
fi

# Update API URL in code
echo ""
echo "📝 Cập nhật API URL..."
if [ -f "src/services/api.js" ]; then
    # Backup original
    cp src/services/api.js src/services/api.js.backup
    
    # Update API_URL
    sed -i.bak "s|const API_URL = .*|const API_URL = '${API_URL}/api';|g" src/services/api.js
    echo -e "${GREEN}✅ Đã cập nhật API URL: ${API_URL}/api${NC}"
else
    echo -e "${RED}❌ Không tìm thấy file src/services/api.js${NC}"
    exit 1
fi

# Install dependencies
echo ""
echo "📦 Cài đặt dependencies..."
npm install

# Build React app
echo ""
echo "🔨 Building React app..."
npm run build

if [ ! -d "build" ]; then
    echo -e "${RED}❌ Build thất bại! Không tìm thấy folder build${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build thành công!${NC}"

# Upload to S3
echo ""
echo "☁️  Đang upload lên S3: ${S3_BUCKET}..."
aws s3 sync build/ s3://${S3_BUCKET} --delete

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Upload thành công!${NC}"
else
    echo -e "${RED}❌ Upload thất bại!${NC}"
    exit 1
fi

# Invalidate CloudFront cache (nếu có)
if [ ! -z "$CLOUDFRONT_ID" ]; then
    echo ""
    echo "🔄 Invalidating CloudFront cache..."
    aws cloudfront create-invalidation \
        --distribution-id ${CLOUDFRONT_ID} \
        --paths "/*"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ CloudFront cache invalidated!${NC}"
    else
        echo -e "${YELLOW}⚠️  CloudFront invalidation thất bại (không quan trọng)${NC}"
    fi
fi

# Restore original api.js
echo ""
echo "🔄 Khôi phục file gốc..."
mv src/services/api.js.backup src/services/api.js
rm -f src/services/api.js.bak

# Get S3 website URL
echo ""
echo "=============================================="
echo -e "${GREEN}🎉 Deploy hoàn thành!${NC}"
echo "=============================================="
echo ""
echo "Frontend URL:"
if [ ! -z "$CLOUDFRONT_ID" ]; then
    echo "  CloudFront: https://${CLOUDFRONT_ID}.cloudfront.net"
fi
echo "  S3 Website: http://${S3_BUCKET}.s3-website-$(aws configure get region).amazonaws.com"
echo ""
echo "Backend API: ${API_URL}/api"
echo ""
echo "=============================================="



