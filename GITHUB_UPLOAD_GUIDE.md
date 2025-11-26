# GitHub Upload Guide for Cook-o-fy

## Step 1: Create .gitignore File

Create a `.gitignore` file in the root directory with:

```
node_modules/
.env
*.log
.DS_Store
frontend/node_modules/
backend/node_modules/
frontend/.cache/
frontend/build/
backend/dist/
.git/
```

## Step 2: Create New GitHub Repository

1. Go to https://github.com
2. Click "New Repository" (+ icon)
3. Name: `cook-o-fy`
4. Description: "Modern Recipe Website with React, Node.js, Express, and MongoDB"
5. Choose Public or Private
6. **DO NOT** initialize with README, .gitignore, or license
7. Click "Create Repository"

## Step 3: Upload to GitHub

Open terminal in project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Cook-o-fy recipe website with all features"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/cook-o-fy.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 4: Verify Upload

1. Go to your GitHub repository URL
2. Check all files are uploaded
3. Verify README.md is displayed

## Important Notes

- **node_modules/** folders should NOT be uploaded (handled by .gitignore)
- Users will run `npm install` to install dependencies
- Make sure `.env` file is NOT uploaded (contains secrets)
- Total upload size should be under 100MB

## If You Get Errors

**Error: "remote origin already exists"**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/cook-o-fy.git
```

**Error: "large files"**
```bash
# Remove node_modules from git tracking
git rm -r --cached node_modules
git commit -m "Remove node_modules"
```

## Done!

Your project is now on GitHub and ready to share!
