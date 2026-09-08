#!/bin/bash

# set -euo pipefail

ENV="${1:-production}"
STACK_NAME="b10cks-website-${ENV}"
REGION="eu-west-1"
NODE_BIN="/opt/homebrew/opt/node@24/bin"

# ─── Guards ───────────────────────────────────────────────────────────────────

if [[ "$(git rev-parse --abbrev-ref HEAD)" != "main" ]]; then
  echo "Error: not on main branch."
  exit 1
fi

git fetch origin main --quiet
LOCAL=$(git rev-parse HEAD)
REMOTE=$(git rev-parse origin/main)
BASE=$(git merge-base HEAD origin/main)

# if [[ "$LOCAL" != "$REMOTE" ]]; then
#   if [[ "$LOCAL" == "$BASE" ]]; then
#     echo "Error: local main is behind origin/main — pull first."
#     exit 1
#   fi
# fi

# if [[ -n "$(git status --porcelain)" ]]; then
#   echo "Error: uncommitted changes present."
#   exit 1
# fi

# ─── Build ────────────────────────────────────────────────────────────────────

echo "▶ nuxt build"
NITRO_PRESET=aws_lambda bun run build

echo "▶ sam build (${ENV})"
sam build --config-env "${ENV}" --cached --parallel

# ─── Deploy Lambda + CloudFormation ──────────────────────────────────────────

echo "▶ sam deploy (${ENV})"
sam deploy --config-env "${ENV}" --profile coderscantina

# ─── Fetch CloudFormation outputs ────────────────────────────────────────────

echo "▶ reading stack outputs"
OUTPUTS=$(aws cloudformation describe-stacks \
  --stack-name "${STACK_NAME}" \
  --region "${REGION}" \
  --query "Stacks[0].Outputs" \
  --profile coderscantina \
  --output json)

S3_BUCKET=$(echo "${OUTPUTS}" | python3 -c "
import json, sys
outputs = json.load(sys.stdin)
print(next(o['OutputValue'] for o in outputs if o['OutputKey'] == 'S3Bucket'))
")

CF_DISTRIBUTION=$(echo "${OUTPUTS}" | python3 -c "
import json, sys
outputs = json.load(sys.stdin)
print(next(o['OutputValue'] for o in outputs if o['OutputKey'] == 'CloudFrontDistribution'))
")

# ─── Sync static assets ───────────────────────────────────────────────────────

echo "▶ s3 sync → ${S3_BUCKET}"
aws s3 sync .output/public/ "s3://${S3_BUCKET}/" \
  --region "${REGION}" \
  --cache-control "public, max-age=31536000, immutable" \
  --profile coderscantina \
  --delete \
  --exclude "*.html" \
  --exclude "*.json" \
  --exclude "*.txt" \
  --exclude "*.xml"

# HTML, JSON, txt and XML get shorter TTLs so content updates propagate quickly
aws s3 sync .output/public/ "s3://${S3_BUCKET}/" \
  --region "${REGION}" \
  --cache-control "public, max-age=0, must-revalidate" \
  --profile coderscantina \
  --exclude "*" \
  --include "*.html" \
  --include "*.json" \
  --include "*.txt" \
  --include "*.xml"

# ─── CloudFront invalidation ─────────────────────────────────────────────────

# echo "▶ cloudfront invalidation → ${CF_DISTRIBUTION}"
# aws cloudfront create-invalidation \
#   --distribution-id "${CF_DISTRIBUTION}" \
#   --paths "/*" \
#   --region us-east-1 \
#   --query "Invalidation.Id" \
#   --output text

echo "✓ deployed ${STACK_NAME}"
