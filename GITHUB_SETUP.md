# GitHub Setup Instructions

## Step 1: Create Repository on GitHub

1. Go to https://github.com/PaagiotisKoulisoglou
2. Click "New repository" (green button)
3. Repository name: `SubscriptionTracker`
4. Description: "A production-ready Subscription Management System API built with Node.js and Express"
5. Choose Public or Private
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repository on GitHub, run these commands:

```bash
# Add remote repository
git remote add origin https://github.com/PaagiotisKoulisoglou/SubscriptionTracker.git

# Add all files (except those in .gitignore)
git add .

# Commit all files
git commit -m "Initial commit: Subscription Tracker API"

# Push to GitHub
git branch -M main
git push -u origin main
```

## Alternative: If you already have a repository

If you already created the repository on GitHub, just run:

```bash
git remote add origin https://github.com/PaagiotisKoulisoglou/SubscriptionTracker.git
git branch -M main
git push -u origin main
```

## Troubleshooting

If you get authentication errors:
- Use GitHub Personal Access Token instead of password
- Or use SSH: `git@github.com:PaagiotisKoulisoglou/SubscriptionTracker.git`

