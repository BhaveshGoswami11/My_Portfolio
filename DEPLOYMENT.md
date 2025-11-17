# Deployment Guide

This guide will help you deploy your portfolio website to production.

## Option 1: Deploy to Vercel (Recommended - Easiest)

Vercel is the easiest way to deploy Next.js applications. It's made by the creators of Next.js.

### Steps:

1. **Push your code to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign up/Login with your GitHub account

3. **Import your project**:
   - Click "Add New Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js settings

4. **Configure (usually auto-detected)**:
   - Framework Preset: Next.js
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

5. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live at `your-project-name.vercel.app`

6. **Custom Domain (Optional)**:
   - Go to Project Settings → Domains
   - Add your custom domain

### That's it! Your portfolio is live! 🎉

---

## Option 2: Deploy to Netlify

### Steps:

1. **Push your code to GitHub** (same as above)

2. **Go to Netlify**:
   - Visit [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub

3. **Import your project**:
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository

4. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - **Important**: Add environment variable:
     - Key: `NEXT_RUNTIME`
     - Value: `nodejs18.x`

5. **Deploy**:
   - Click "Deploy site"
   - Your site will be live at `random-name.netlify.app`

---

## Option 3: Build and Test Locally First

Before deploying, test your build locally:

```bash
# Install dependencies (if not done)
npm install

# Build the project
npm run build

# Test the production build locally
npm start
```

Visit `http://localhost:3000` to see your production build.

---

## Quick Deploy Commands

### For Vercel (using CLI):

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## Environment Variables (if needed later)

If you add environment variables:
- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables

---

## Troubleshooting

### Build Fails:
- Make sure all dependencies are in `package.json`
- Check for TypeScript errors: `npm run build`
- Ensure Node.js version is 18+ (Vercel/Netlify auto-handle this)

### Images not loading:
- Make sure images are in the `public` folder
- Check image paths are correct

### Styling issues:
- Ensure TailwindCSS is properly configured
- Check `tailwind.config.ts` and `postcss.config.mjs`

---

## Recommended: Vercel

**Why Vercel?**
- ✅ Made by Next.js creators
- ✅ Zero configuration needed
- ✅ Automatic HTTPS
- ✅ Free tier is generous
- ✅ Automatic deployments on git push
- ✅ Fast global CDN
- ✅ Easy custom domains

---

## Next Steps After Deployment

1. Update your portfolio URL in:
   - `src/data/personal.ts` (if you have a portfolio field)
   - LinkedIn profile
   - Resume
   - Email signature

2. Test all pages:
   - Home
   - About
   - Experience
   - Projects
   - Contact

3. Check mobile responsiveness

4. Test dark/light mode toggle

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Netlify Docs: https://docs.netlify.com

