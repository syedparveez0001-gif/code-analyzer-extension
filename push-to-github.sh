#!/bin/bash

# GitHub Push Helper Script
# This script helps you push your repository to GitHub with proper authentication

set -e

echo "================================"
echo "GitHub Push Helper"
echo "================================"
echo ""

cd /home/sudoman/Desktop/code-analyzer-extension

# Check current status
echo "📊 Repository Status:"
git status --short
echo ""

# Ask user for Personal Access Token
echo "To push to GitHub, you need a Personal Access Token."
echo "Follow these steps:"
echo ""
echo "1. Go to: https://github.com/settings/tokens?type=beta"
echo "2. Click 'Generate new token (classic)'"
echo "3. Select scope: 'repo' (full control)"
echo "4. Click 'Generate token'"
echo "5. Copy the token"
echo ""

read -sp "Paste your Personal Access Token here: " TOKEN
echo ""
echo ""

if [ -z "$TOKEN" ]; then
    echo "❌ No token provided. Exiting."
    exit 1
fi

# Store credentials temporarily
echo "https://syedparveez0001-gif:${TOKEN}@github.com" > ~/.git-credentials-temp
git config --global credential.helper 'store --file ~/.git-credentials-temp'

# Try to push
echo "🚀 Pushing to GitHub..."
if git push origin main; then
    echo ""
    echo "✅ SUCCESS! Your repository has been pushed to GitHub!"
    echo "📍 View it at: https://github.com/syedparveez0001-gif/code-analyzer-extension"
    echo ""
    
    # Cleanup
    rm -f ~/.git-credentials-temp
    git config --global --unset credential.helper
    
    exit 0
else
    echo ""
    echo "❌ Push failed. Troubleshooting:"
    echo "   - Make sure the token has 'repo' scope"
    echo "   - Make sure the token hasn't expired"
    echo "   - Check your username: syedparveez0001-gif"
    
    # Cleanup
    rm -f ~/.git-credentials-temp
    git config --global --unset credential.helper
    
    exit 1
fi
