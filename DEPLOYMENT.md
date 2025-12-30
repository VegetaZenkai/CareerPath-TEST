# How to Deploy Your Website for FREE

## Option 1: Vercel (Easiest - Recommended) ⭐

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Sign up for free

### Step 2: Push Your Code to GitHub
1. Open terminal in your project folder
2. Run these commands:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/career-path.git
git push -u origin main
```
(Replace YOUR_USERNAME with your GitHub username)

### Step 3: Deploy to Vercel
1. Go to https://vercel.com
2. Sign up with GitHub (free)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect it's a Vite project
6. Click "Deploy"
7. Wait 2-3 minutes
8. Your site will be live at: `https://your-project-name.vercel.app`

**That's it!** Your site is now live and free forever.

---

## Option 2: Netlify (Also Easy)

### Step 1: Build Your Project
```bash
npm run build
```

### Step 2: Deploy
1. Go to https://www.netlify.com
2. Sign up for free
3. Drag and drop your `dist` folder (created after build)
4. Your site is live!

Or connect to GitHub for automatic deployments.

---

## Option 3: GitHub Pages (Free but needs setup)

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`
4. Enable GitHub Pages in your repo settings

---

## Quick Deploy Commands

### Build for production:
```bash
npm run build
```

This creates a `dist` folder with all your files ready to deploy.

### Preview the build locally:
```bash
npm run preview
```

---

## Recommended: Vercel
- ✅ Completely free
- ✅ Automatic deployments from GitHub
- ✅ Custom domain support (free)
- ✅ Fast global CDN
- ✅ HTTPS automatically
- ✅ Zero configuration needed



