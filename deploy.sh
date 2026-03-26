#!/bin/bash

# Code Analyzer Extension - GitHub Deployment Script
# This script will deploy the project to GitHub with your credentials

set -e

echo "╔════════════════════════════════════════════════════════════════════════════════╗"
echo "║                  Code Analyzer - GitHub Deployment Script                     ║"
echo "╚════════════════════════════════════════════════════════════════════════════════╝"
echo ""

# Configuration
GITHUB_USERNAME="syedparveez0001-gif"
GITHUB_EMAIL="syedparveez0001@gmail.com"
REPO_NAME="code-analyzer-extension"
PROJECT_DIR="$HOME/Desktop/code-analyzer-extension"

echo "📋 Configuration:"
echo "   Username: $GITHUB_USERNAME"
echo "   Email: $GITHUB_EMAIL"
echo "   Repository: $REPO_NAME"
echo "   Project: $PROJECT_DIR"
echo ""

# Step 1: Navigate to project
echo "📁 Step 1: Navigating to project directory..."
cd "$PROJECT_DIR" || { echo "❌ Error: Project directory not found!"; exit 1; }
echo "✅ Current directory: $(pwd)"
echo ""

# Step 2: Configure git
echo "🔧 Step 2: Configuring Git..."
git config user.name "$GITHUB_USERNAME"
git config user.email "$GITHUB_EMAIL"
git config --local user.name
git config --local user.email
echo "✅ Git configured with:"
echo "   Name: $(git config user.name)"
echo "   Email: $(git config user.email)"
echo ""

# Step 3: Verify git status
echo "📊 Step 3: Verifying project status..."
echo "✅ Commits:"
git log --oneline | head -5
echo "..."
echo ""
echo "✅ Files ready:"
find . -type f ! -path './.git/*' | wc -l
echo "files"
echo ""

# Step 4: Check if remote already exists
echo "🔍 Step 4: Checking for existing remote..."
if git remote | grep -q origin; then
    echo "⚠️  Remote 'origin' already exists. Removing..."
    git remote remove origin
fi
echo "✅ Ready to add new remote"
echo ""

# Step 5: Add remote repository
echo "🔗 Step 5: Adding GitHub remote..."
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
echo "   Repository URL: $REPO_URL"
git remote add origin "$REPO_URL"
echo "✅ Remote added: $(git remote -v | head -1)"
echo ""

# Step 6: Create/setup branch
echo "🌿 Step 6: Setting up main branch..."
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
echo "   Current branch: $CURRENT_BRANCH"
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "   Renaming to 'main'..."
    git branch -M main
fi
echo "✅ Branch ready: $(git branch --show-current)"
echo ""

# Step 7: Display push command
echo "═══════════════════════════════════════════════════════════════════════════════════"
echo ""
echo "🚀 Step 7: Ready to push to GitHub!"
echo ""
echo "⚠️  IMPORTANT: Before pushing, you must:"
echo ""
echo "1️⃣  Create a repository on GitHub:"
echo "   → Go to https://github.com/new"
echo "   → Repository name: $REPO_NAME"
echo "   → Description: Firefox browser extension for analyzing code using local LLM"
echo "   → Make it: PUBLIC"
echo "   → Do NOT initialize with README"
echo "   → Click: Create repository"
echo ""
echo "2️⃣  Then run this command to push:"
echo ""
echo "   git push -u origin main"
echo ""
echo "═══════════════════════════════════════════════════════════════════════════════════"
echo ""

# Prompt user
read -p "Have you created the repository on GitHub? (yes/no): " response

if [ "$response" != "yes" ]; then
    echo "❌ Please create the repository first at https://github.com/new"
    echo "   Repository name: $REPO_NAME"
    echo "   Make it PUBLIC"
    echo "   Then run this script again."
    exit 1
fi

echo ""
echo "📤 Pushing code to GitHub..."
echo ""

# Step 8: Push to GitHub
git push -u origin main

echo ""
echo "✅ SUCCESS! Your project has been deployed to GitHub!"
echo ""
echo "📍 Your repository: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo ""
echo "🎯 Next steps:"
echo "   1. Visit: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo "   2. Verify all files are there"
echo "   3. Add topics in Settings (firefox, extension, llm, ai, code-analysis)"
echo "   4. Add link to your portfolio"
echo "   5. Share with friends!"
echo ""
echo "📚 Documentation:"
echo "   • README.md - Main documentation"
echo "   • SETUP.md - Installation guide"
echo "   • TROUBLESHOOTING_NON_TECHNICAL.md - For users"
echo "   • TROUBLESHOOTING_TECHNICAL.md - For developers"
echo ""
echo "🎉 Congratulations! Your Code Analyzer is now on GitHub! 🚀"
echo ""
