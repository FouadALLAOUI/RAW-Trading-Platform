#!/bin/bash

# ============================================================================
# Security Headers Validation Script
# ============================================================================
# Purpose: Validate security headers on deployed application
# Usage: ./validate-security-headers.sh <url>
# ============================================================================

set -e

URL="${1:-http://localhost:3000}"
OUTPUT_FILE="${2:-security-headers-report.txt}"

echo "=============================================="
echo "🛡️ Security Headers Validation"
echo "=============================================="
echo "Target URL: $URL"
echo "Output: $OUTPUT_FILE"
echo ""

# Fetch headers
echo "📥 Fetching headers..."
HEADERS=$(curl -sI "$URL" | tr -d '\r')

# Save headers
echo "$HEADERS" > "$OUTPUT_FILE"

# Required security headers
declare -A REQUIRED_HEADERS=(
    ["X-Frame-Options"]="Prevents clickjacking attacks"
    ["X-Content-Type-Options"]="Prevents MIME type sniffing"
    ["Content-Security-Policy"]="Restricts resource loading"
    ["Strict-Transport-Security"]="Enforces HTTPS"
    ["Referrer-Policy"]="Controls referrer information"
    ["Permissions-Policy"]="Controls browser features"
)

# Check each header
MISSING_COUNT=0
echo ""
echo "🔍 Checking required headers:"
echo "=============================================="

for header in "${!REQUIRED_HEADERS[@]}"; do
    if echo "$HEADERS" | grep -qi "^$header:"; then
        VALUE=$(echo "$HEADERS" | grep -i "^$header:" | cut -d':' -f2- | tr -d ' ')
        echo "✅ $header: $VALUE"
    else
        echo "❌ MISSING: $header"
        echo "   Purpose: ${REQUIRED_HEADERS[$header]}"
        ((MISSING_COUNT++))
    fi
done

echo ""
echo "=============================================="

# Summary
if [ $MISSING_COUNT -eq 0 ]; then
    echo "✅ All required security headers present!"
    exit 0
else
    echo "⚠️  $MISSING_COUNT security header(s) missing!"
    echo "   Please configure missing headers in next.config.ts"
    exit 1
fi
