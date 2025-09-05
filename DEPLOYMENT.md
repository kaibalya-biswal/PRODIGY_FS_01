# Deployment Guide

This guide will help you deploy your secure authentication app to various platforms.

## Prerequisites

1. Complete the setup steps in the main README
2. Have your Supabase project configured
3. Build the project: `npm run build`

## Deployment Options

### 1. Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard:
   - `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anon key
3. **Deploy**: Vercel will automatically build and deploy

### 2. Netlify

1. **Connect your repository** to Netlify
2. **Set environment variables** in Netlify dashboard:
   - `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anon key
3. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `build`
4. **Deploy**: Netlify will automatically build and deploy

### 3. GitHub Pages

1. **Install gh-pages**: `npm install --save-dev gh-pages`
2. **Add to package.json scripts**:
   ```json
   "homepage": "https://yourusername.github.io/your-repo-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. **Deploy**: `npm run deploy`

### 4. Traditional Web Hosting

1. **Build the project**: `npm run build`
2. **Upload the `build` folder** to your web server
3. **Set up environment variables** on your server (if supported)

## Environment Variables

Make sure to set these environment variables in your deployment platform:

- `REACT_APP_SUPABASE_ANON_KEY`: Your Supabase anon key

## Security Notes

- Never commit your `.env` file to version control
- Use environment variables for all sensitive configuration
- Ensure your Supabase project has proper RLS policies enabled
- Consider setting up custom domains with SSL certificates

## Post-Deployment

1. **Test authentication flows** on the deployed site
2. **Verify database connections** are working
3. **Check that all routes** are accessible
4. **Test role-based access control**

## Troubleshooting

- **Build fails**: Check that all dependencies are in package.json
- **Environment variables not working**: Ensure they start with `REACT_APP_`
- **Authentication not working**: Verify Supabase configuration and RLS policies
- **Routes not working**: Check that you're using client-side routing (HashRouter vs BrowserRouter)
