# Deployment Guide

## Deploy to Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Task Planner application"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"
   - Your app will be live in minutes!

## Deploy to Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

3. **Or drag & drop**:
   - Go to [netlify.com](https://netlify.com)
   - Drag the `dist` folder to the deploy area
   - Your site will be live immediately

## Environment Variables

No environment variables are required for this application as it runs entirely in the browser with local state management.

## Build Configuration

The project uses:
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 18+

## Performance Notes

- Bundle size: ~262KB (gzipped: ~82KB)
- Optimized for modern browsers
- Uses efficient React patterns and memo
- CSS is minified and optimized

## Post-Deployment

After deployment, test these features:
1. ✅ Calendar loads with current month
2. ✅ Demo tasks are visible
3. ✅ Drag selection creates new tasks
4. ✅ Tasks can be dragged between days
5. ✅ Filtering works in sidebar
6. ✅ Search functionality works
7. ✅ Responsive design on mobile