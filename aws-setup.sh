#!/bin/bash
# aws-setup.sh
# ─────────────────────────────────────────────────────────────────
# One-time AWS infrastructure setup for your portfolio
# Run this ONCE from your terminal after installing AWS CLI
#
# Prerequisites:
#   1. Install AWS CLI: https://aws.amazon.com/cli/
#   2. Run: aws configure  (enter your Access Key, Secret, region)
#   3. Then run: chmod +x aws-setup.sh && ./aws-setup.sh
# ─────────────────────────────────────────────────────────────────

set -e  # Exit on any error

# ── CONFIG — edit these ──────────────────────────────────────────
BUCKET_NAME="tirth-portfolio-$(date +%Y)"   # Must be globally unique
REGION="us-east-1"
# ────────────────────────────────────────────────────────────────

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   Tirth Portfolio — AWS Setup Script     ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# ── STEP 1: Create S3 Bucket ─────────────────────────────────────
echo "▸ [1/5] Creating S3 bucket: $BUCKET_NAME"
if [ "$REGION" = "us-east-1" ]; then
  aws s3api create-bucket \
    --bucket "$BUCKET_NAME" \
    --region "$REGION"
else
  aws s3api create-bucket \
    --bucket "$BUCKET_NAME" \
    --region "$REGION" \
    --create-bucket-configuration LocationConstraint="$REGION"
fi

# ── STEP 2: Configure bucket for static website ──────────────────
echo "▸ [2/5] Enabling static website hosting"
aws s3api put-bucket-website \
  --bucket "$BUCKET_NAME" \
  --website-configuration '{
    "IndexDocument": {"Suffix": "index.html"},
    "ErrorDocument": {"Key": "index.html"}
  }'

# ── STEP 3: Disable block public access ──────────────────────────
echo "▸ [3/5] Configuring public access"
aws s3api put-public-access-block \
  --bucket "$BUCKET_NAME" \
  --public-access-block-configuration \
    "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"

# Bucket policy for public read
aws s3api put-bucket-policy \
  --bucket "$BUCKET_NAME" \
  --policy "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [{
      \"Sid\": \"PublicReadGetObject\",
      \"Effect\": \"Allow\",
      \"Principal\": \"*\",
      \"Action\": \"s3:GetObject\",
      \"Resource\": \"arn:aws:s3:::$BUCKET_NAME/*\"
    }]
  }"

# ── STEP 4: Create CloudFront Distribution ───────────────────────
echo "▸ [4/5] Creating CloudFront distribution (this takes ~3 min)"
DISTRIBUTION_JSON=$(aws cloudfront create-distribution \
  --distribution-config "{
    \"CallerReference\": \"portfolio-$(date +%s)\",
    \"Comment\": \"Tirth Portfolio CDN\",
    \"DefaultRootObject\": \"index.html\",
    \"Origins\": {
      \"Quantity\": 1,
      \"Items\": [{
        \"Id\": \"S3-$BUCKET_NAME\",
        \"DomainName\": \"$BUCKET_NAME.s3-website-$REGION.amazonaws.com\",
        \"CustomOriginConfig\": {
          \"HTTPPort\": 80,
          \"HTTPSPort\": 443,
          \"OriginProtocolPolicy\": \"http-only\"
        }
      }]
    },
    \"DefaultCacheBehavior\": {
      \"TargetOriginId\": \"S3-$BUCKET_NAME\",
      \"ViewerProtocolPolicy\": \"redirect-to-https\",
      \"CachePolicyId\": \"658327ea-f89d-4fab-a63d-7e88639e58f6\",
      \"Compress\": true,
      \"AllowedMethods\": {
        \"Quantity\": 2,
        \"Items\": [\"GET\", \"HEAD\"],
        \"CachedMethods\": {\"Quantity\": 2, \"Items\": [\"GET\", \"HEAD\"]}
      }
    },
    \"CustomErrorResponses\": {
      \"Quantity\": 1,
      \"Items\": [{
        \"ErrorCode\": 404,
        \"ResponsePagePath\": \"/index.html\",
        \"ResponseCode\": \"200\",
        \"ErrorCachingMinTTL\": 0
      }]
    },
    \"Enabled\": true,
    \"PriceClass\": \"PriceClass_100\",
    \"HttpVersion\": \"http2\"
  }")

DISTRIBUTION_ID=$(echo "$DISTRIBUTION_JSON" | python3 -c "import sys,json; print(json.load(sys.stdin)['Distribution']['Id'])")
DISTRIBUTION_DOMAIN=$(echo "$DISTRIBUTION_JSON" | python3 -c "import sys,json; print(json.load(sys.stdin)['Distribution']['DomainName'])")

# ── STEP 5: Create IAM User for GitHub Actions ───────────────────
echo "▸ [5/5] Creating IAM user for CI/CD"
IAM_USER="portfolio-deployer"
aws iam create-user --user-name "$IAM_USER" 2>/dev/null || echo "  (IAM user already exists)"

# Inline policy for S3 + CloudFront
aws iam put-user-policy \
  --user-name "$IAM_USER" \
  --policy-name "PortfolioDeployPolicy" \
  --policy-document "{
    \"Version\": \"2012-10-17\",
    \"Statement\": [
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"s3:PutObject\",\"s3:GetObject\",\"s3:DeleteObject\",\"s3:ListBucket\"],
        \"Resource\": [\"arn:aws:s3:::$BUCKET_NAME\",\"arn:aws:s3:::$BUCKET_NAME/*\"]
      },
      {
        \"Effect\": \"Allow\",
        \"Action\": [\"cloudfront:CreateInvalidation\",\"cloudfront:GetInvalidation\"],
        \"Resource\": \"arn:aws:cloudfront::*:distribution/$DISTRIBUTION_ID\"
      }
    ]
  }"

KEYS=$(aws iam create-access-key --user-name "$IAM_USER")
ACCESS_KEY=$(echo "$KEYS" | python3 -c "import sys,json; print(json.load(sys.stdin)['AccessKey']['AccessKeyId'])")
SECRET_KEY=$(echo "$KEYS" | python3 -c "import sys,json; print(json.load(sys.stdin)['AccessKey']['SecretAccessKey'])")

# ── DONE ─────────────────────────────────────────────────────────
echo ""
echo "╔══════════════════════════════════════════════════════╗"
echo "║              ✅  SETUP COMPLETE!                     ║"
echo "╠══════════════════════════════════════════════════════╣"
echo "║  S3 Bucket:       $BUCKET_NAME"
echo "║  Region:          $REGION"
echo "║  CloudFront ID:   $DISTRIBUTION_ID"
echo "║  Live URL:        https://$DISTRIBUTION_DOMAIN"
echo "╠══════════════════════════════════════════════════════╣"
echo "║  ADD THESE TO GitHub → Settings → Secrets:          ║"
echo "╠══════════════════════════════════════════════════════╣"
echo "║  AWS_ACCESS_KEY_ID     = $ACCESS_KEY"
echo "║  AWS_SECRET_ACCESS_KEY = $SECRET_KEY"
echo "║  AWS_S3_BUCKET         = $BUCKET_NAME"
echo "║  AWS_CLOUDFRONT_ID     = $DISTRIBUTION_ID"
echo "║  AWS_REGION            = $REGION"
echo "╚══════════════════════════════════════════════════════╝"
echo ""
echo "⚠️  SAVE THE KEYS ABOVE — they won't be shown again!"
echo ""
echo "Next steps:"
echo "  1. Copy the secrets above to GitHub"
echo "  2. git add . && git commit -m 'initial commit' && git push origin main"
echo "  3. Watch GitHub Actions deploy your site automatically!"
echo "  4. Your site will be live at: https://$DISTRIBUTION_DOMAIN"
echo ""
