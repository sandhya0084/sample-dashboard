# 🚀 Deployment Guide - Vercel

This guide explains how to deploy the Learning Dashboard application to Vercel.

## 📋 Prerequisites

1. **GitHub Repository** - Your code must be pushed to GitHub (already done ✅)
2. **Vercel Account** - Free account at [vercel.com](https://vercel.com)
3. **GitHub Connected to Vercel** - Link your GitHub account to Vercel

## 🔧 Step-by-Step Deployment

### Step 1: Connect GitHub to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Continue with GitHub"
3. Authorize Vercel to access your GitHub repositories
4. You'll see your GitHub profile connected

### Step 2: Import Your Project

1. Click "Add New..." → "Project"
2. Click "Import Git Repository"
3. Search for `sample-dashboard` repository
4. Click "Import"

### Step 3: Configure Project Settings

#### Project Name
- Keep default or customize (e.g., `learning-dashboard`)

#### Framework
- **Root Directory**: Leave as root (Vercel will auto-detect)
- **Framework**: Vercel will detect it as Vite

#### Build Settings
The configuration should be:
- **Build Command**: `npm install && cd frontend && npm install && npm run build`
- **Output Directory**: `frontend/dist`
- **Install Command**: `npm install`

### Step 4: Environment Variables

Add these environment variables in Vercel:

**Go to: Project Settings → Environment Variables**

#### For Frontend (.env.production)
```
VITE_API_URL=https://your-vercel-domain.vercel.app/api
```

#### For Backend (.env)
```
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET=your_secure_jwt_secret_key_here
NODE_ENV=production
```

⚠️ **Important**: Generate a strong JWT_SECRET for production!

### Step 5: Configure Custom Build Script

Since this is a monorepo, you might need to update the build configuration:

**In your `vercel.json` file (already created)**:
- Routes are configured for `/api/*` to go to backend
- Other routes go to frontend
- Both frontend and backend are built and deployed

### Step 6: Deploy

1. Click "Deploy"
2. Vercel will start building your project
3. Wait for build to complete (~2-3 minutes)
4. You'll get a deployment URL like: `https://your-project.vercel.app`

## 📱 After Deployment

### Test Your Application

1. Open your Vercel URL
2. Create an account or login
3. Access the dashboard with all features

### Monitor Deployment

- **Logs**: Go to Deployments → View deployment → Logs
- **Analytics**: Check project analytics in Vercel dashboard
- **Errors**: If deployment fails, check build logs for errors

## 🔌 Database Setup

For Vercel deployment, you have options:

### Option 1: SQLite (Current - Limited)
- Works but has file persistence issues
- Not ideal for production

### Option 2: PostgreSQL (Recommended)
1. Create a PostgreSQL database (Railway, Supabase, or Neon)
2. Update `DATABASE_URL` environment variable with your database connection string
3. Run migrations in Vercel
4. Update your Prisma schema if needed

### Option 3: MongoDB
1. Create MongoDB Atlas account
2. Get connection string
3. Update Prisma schema to use MongoDB
4. Set `DATABASE_URL` in Vercel

## 🚨 Common Issues & Solutions

### Issue: Build fails with "Cannot find module"
**Solution**: Check that all dependencies are listed in package.json files

### Issue: Environment variables not working
**Solution**: 
- Verify variables are set in Vercel project settings
- For frontend, prefix with `VITE_` 
- Restart deployment after adding variables

### Issue: API calls returning 404
**Solution**:
- Check that `VITE_API_URL` points to correct Vercel domain
- Verify backend API routes are correct
- Check browser console for full error

### Issue: Database errors
**Solution**:
- Ensure DATABASE_URL is correctly set
- Run Prisma migrations
- Check database connection string format

## 📊 Environment Variables Reference

### Frontend (.env files)
```
VITE_API_URL=http://localhost:4000  # Development
VITE_API_URL=/api                   # Production
```

### Backend (.env)
```
PORT=4000
DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET=secure-random-string-here
NODE_ENV=production
```

## 🔐 Security Best Practices

1. **Never commit .env files** - Already in .gitignore ✅
2. **Use strong JWT_SECRET** - Generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
3. **Enable HTTPS** - Vercel does this automatically
4. **Update dependencies** - Run `npm audit fix` periodically
5. **Use environment-specific secrets** - Different JWT_SECRET for dev/prod

## 📈 Performance Tips

1. **Enable Caching**: Vercel handles this automatically
2. **Optimize Images**: Consider image optimization for courses
3. **Minify Code**: Vite handles this in build
4. **Monitor Performance**: Use Vercel Analytics (paid feature)

## 🔄 Continuous Deployment

- Every push to `main` branch auto-deploys
- Previous deployments are archived
- Rollback available: Deployments → Select previous → "Redeploy"

## 📚 Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [Prisma on Vercel](https://www.prisma.io/docs/guides/database/railway)
- [Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Deploy from Git](https://vercel.com/docs/concepts/git)

## ✅ Deployment Checklist

- [ ] GitHub repository created and pushed
- [ ] Vercel account created
- [ ] GitHub connected to Vercel
- [ ] Project imported to Vercel
- [ ] Build settings configured
- [ ] Environment variables added
- [ ] Deployment successful
- [ ] Application tested on Vercel URL
- [ ] SSL certificate active (automatic)
- [ ] Custom domain added (optional)

## 🎉 You're Done!

Your Learning Dashboard is now live on Vercel! 🚀

For custom domain setup or advanced configurations, refer to [Vercel documentation](https://vercel.com/docs).

---

**Need Help?** Check the Vercel documentation or join the [Vercel community](https://discord.gg/vercel)
