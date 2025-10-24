# Deployment Guide - FASTag Recharge Website

This guide will help you deploy your FASTag Recharge website to various hosting platforms.

---

## 📦 Build for Production

Before deploying, you need to create a production build:

```bash
npm run build
```

This will:
- Create an optimized production build
- Minify JavaScript and CSS
- Optimize images and assets
- Generate files in the `dist/` directory

To preview the production build locally:

```bash
npm run preview
```

---

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is perfect for React + Vite applications and offers free hosting.

#### Method A: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **fastag-recharge** (or your choice)
   - Directory? **./dist**
   - Override settings? **N**

5. Your site is now live! 🎉

#### Method B: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

---

### Option 2: Netlify

Netlify offers easy deployment with continuous integration.

#### Method A: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login:
```bash
netlify login
```

3. Initialize:
```bash
netlify init
```

4. Deploy:
```bash
netlify deploy --prod
```

#### Method B: Netlify Dashboard

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect to GitHub
5. Select your repository
6. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click "Deploy site"

#### Netlify Configuration File

Create `netlify.toml` in your project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### Option 3: GitHub Pages

Deploy directly from your GitHub repository.

#### Steps:

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/fastag-recharge"
}
```

3. Update `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/fastag-recharge/' // Your repo name
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in repository settings:
   - Go to Settings → Pages
   - Source: **gh-pages branch**
   - Save

---

### Option 4: Firebase Hosting

Google's Firebase offers fast and secure hosting.

#### Steps:

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login:
```bash
firebase login
```

3. Initialize:
```bash
firebase init hosting
```

4. Configure:
   - Public directory: **dist**
   - Single-page app: **Yes**
   - Automatic builds: **No**

5. Build and deploy:
```bash
npm run build
firebase deploy
```

#### Firebase Configuration

Your `firebase.json` should look like:

```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

---

### Option 5: Render

Render offers free static site hosting.

#### Steps:

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Click "New Static Site"
4. Connect GitHub repository
5. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
6. Click "Create Static Site"

---

### Option 6: Railway

Railway provides modern deployment with great DX.

#### Steps:

1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Railway auto-detects settings
7. Click "Deploy"

---

### Option 7: Surge

Simple, single-command deployment.

#### Steps:

1. Install Surge:
```bash
npm install -g surge
```

2. Build:
```bash
npm run build
```

3. Deploy:
```bash
cd dist
surge
```

4. Follow prompts:
   - Domain: Press enter for random or type custom
   - Email/Password: Create account or login

---

## 🔧 Environment Configuration

### For Production

If you add environment variables later, create `.env.production`:

```env
VITE_API_URL=https://api.yoursite.com
VITE_APP_NAME=FASTag Recharge
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

### Important Notes:
- All env vars must start with `VITE_`
- Never commit `.env` files with secrets
- Use platform-specific env var settings for sensitive data

---

## 🌐 Custom Domain Setup

### For Vercel:

1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS:
   - Type: **A Record**
   - Name: **@**
   - Value: **76.76.21.21**
   
   OR
   
   - Type: **CNAME**
   - Name: **www**
   - Value: **cname.vercel-dns.com**

### For Netlify:

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS:
   - Type: **A Record**
   - Name: **@**
   - Value: **75.2.60.5**
   
   OR use Netlify DNS for automatic configuration

---

## 📊 Performance Optimization

### Before Deployment:

1. **Optimize Images**: Use WebP format, compress images
2. **Code Splitting**: Implement lazy loading for routes
3. **Remove Console Logs**: Clean up debug code
4. **Minification**: Ensure build process minifies code
5. **Compression**: Enable gzip/brotli compression

### Vite Optimization:

Your `vite.config.js` can include:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
})
```

---

## 🔒 Security Checklist

Before going live:

- [ ] Remove all console.logs with sensitive data
- [ ] Implement rate limiting (if using API)
- [ ] Add HTTPS (most platforms do this automatically)
- [ ] Validate all user inputs
- [ ] Sanitize data before storage
- [ ] Add CSP headers (Content Security Policy)
- [ ] Enable CORS properly (if using API)
- [ ] Use environment variables for sensitive data

---

## 📈 Post-Deployment

### Analytics

Add Google Analytics or similar:

1. Create `public/analytics.js`
2. Add script to `index.html`
3. Track page views and events

### Monitoring

Consider adding:
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Hotjar**: User behavior analytics

### SEO

1. Add `robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

2. Add `sitemap.xml` (can generate with tools)

3. Update meta tags in `index.html`:
```html
<meta name="description" content="Quick and easy FASTag recharge">
<meta name="keywords" content="FASTag, recharge, toll, payment">
<meta property="og:title" content="FASTag Recharge">
<meta property="og:description" content="Quick and easy FASTag recharge">
<meta property="og:image" content="https://yoursite.com/og-image.jpg">
```

---

## 🐛 Troubleshooting

### Issue: Blank page after deployment

**Solution**: Check if base URL is set correctly in `vite.config.js`

### Issue: Routes not working (404 on refresh)

**Solution**: Configure redirects for SPA:

**Vercel** - Create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

**Netlify** - Create `_redirects` in `public/`:
```
/*    /index.html   200
```

### Issue: Assets not loading

**Solution**: Check base path in config and ensure assets are in `public/` or imported correctly

---

## 📱 PWA (Progressive Web App)

To make it installable:

1. Install plugin:
```bash
npm install vite-plugin-pwa -D
```

2. Update `vite.config.js`:
```javascript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'FASTag Recharge',
        short_name: 'FASTag',
        description: 'Quick and easy FASTag recharge',
        theme_color: '#6B46C1',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

---

## 🎉 Deployment Checklist

Before going live:

- [ ] Run `npm run build` successfully
- [ ] Test production build locally with `npm run preview`
- [ ] Check all routes work
- [ ] Test on mobile devices
- [ ] Verify all forms work
- [ ] Check localStorage functionality
- [ ] Test in different browsers
- [ ] Optimize images
- [ ] Remove debug code
- [ ] Update README with live URL
- [ ] Configure custom domain (optional)
- [ ] Set up analytics (optional)
- [ ] Add error tracking (optional)
- [ ] Test performance (Lighthouse)
- [ ] Verify SEO meta tags

---

## 🌟 Recommended: Vercel

For this project, **Vercel** is recommended because:

✅ Free tier is generous  
✅ Automatic HTTPS  
✅ Global CDN  
✅ Zero configuration  
✅ Automatic deployments on git push  
✅ Preview deployments for branches  
✅ Great performance  
✅ Easy custom domain setup  

---

## 📞 Support

If you encounter issues:

1. Check platform-specific documentation
2. Review build logs
3. Test locally first
4. Check browser console for errors
5. Verify all dependencies are installed

---

## 🚀 Quick Deploy Commands

```bash
# Build
npm run build

# Vercel
vercel

# Netlify
netlify deploy --prod

# Firebase
firebase deploy

# Surge
cd dist && surge
```

---

**Your FASTag Recharge website is ready to go live! 🎊**

Choose your preferred platform and follow the steps above. Most deployments take less than 5 minutes!

