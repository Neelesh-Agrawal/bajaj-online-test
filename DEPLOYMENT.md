# 🚀 Deployment Guide for BFHL REST API

This guide will help you deploy your BFHL REST API to various cloud platforms.

## 📋 Prerequisites

- Node.js project with all dependencies installed
- Git repository (public or private)
- Account on your chosen deployment platform

## 🌐 Deployment Options

### 1. Vercel (Recommended - Free & Easy)

**Vercel** is the easiest platform for deploying Node.js APIs with automatic deployments from Git.

#### Steps:
1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy: `Y`
   - Which scope: Choose your account
   - Link to existing project: `N`
   - Project name: `bfhl-rest-api` (or press Enter for default)
   - Directory: `.` (current directory)
   - Override settings: `N`

5. **Your API will be deployed to:**
   ```
   https://your-project-name.vercel.app
   ```

6. **Test your deployed API:**
   ```bash
   curl -X POST https://your-project-name.vercel.app/bfhl \
     -H "Content-Type: application/json" \
     -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
   ```

#### Automatic Deployments:
- Connect your GitHub repository to Vercel
- Every push to main branch triggers automatic deployment
- Preview deployments for pull requests

---

### 2. Render (Free Tier Available)

**Render** offers a generous free tier for web services.

#### Steps:
1. **Go to [render.com](https://render.com) and sign up**

2. **Create a new Web Service:**
   - Connect your GitHub repository
   - Choose the repository with your BFHL API

3. **Configure the service:**
   - **Name:** `bfhl-rest-api`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (or choose paid if needed)

4. **Environment Variables (optional):**
   - `NODE_ENV`: `production`
   - `PORT`: `10000` (Render's default)

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for build and deployment

6. **Your API will be available at:**
   ```
   https://your-service-name.onrender.com
   ```

---

### 3. Railway (Free Tier Available)

**Railway** is another excellent option with automatic Node.js detection.

#### Steps:
1. **Go to [railway.app](https://railway.app) and sign up**

2. **Create a new project:**
   - Click "New Project"
   - Choose "Deploy from GitHub repo"

3. **Select your repository:**
   - Railway will automatically detect it's a Node.js project
   - It will use the `start` script from package.json

4. **Deploy:**
   - Railway will automatically build and deploy
   - No additional configuration needed

5. **Your API will be available at:**
   ```
   https://your-project-name.railway.app
   ```

---

## 🔧 Configuration Files

### Vercel Configuration (`vercel.json`)
```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

### Environment Variables
Create a `.env` file for local development (don't commit this):
```env
NODE_ENV=development
PORT=3000
```

## 🧪 Testing Deployed API

### Test Health Endpoint
```bash
curl https://your-deployed-url.com/health
```

### Test Main Endpoint
```bash
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

### Test with PowerShell
```powershell
Invoke-WebRequest -Uri "https://your-deployed-url.com/bfhl" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

## 📱 Testing Tools

### 1. **Postman**
- Import the collection or create new requests
- Test all endpoints easily

### 2. **Insomnia**
- Similar to Postman, great for API testing

### 3. **cURL (Command Line)**
- Perfect for quick tests and automation

### 4. **Browser**
- Test GET endpoints directly in browser

## 🚨 Common Issues & Solutions

### 1. **Port Issues**
- **Problem:** App tries to use port 3000
- **Solution:** Use `process.env.PORT` (already implemented)

### 2. **CORS Issues**
- **Problem:** Frontend can't access API
- **Solution:** CORS is already enabled in the code

### 3. **Environment Variables**
- **Problem:** API doesn't work in production
- **Solution:** Check platform-specific environment variable setup

### 4. **Build Failures**
- **Problem:** Deployment fails during build
- **Solution:** Ensure all dependencies are in `package.json`

## 🔒 Security Considerations

- ✅ **Helmet.js** - Security headers
- ✅ **CORS** - Cross-origin configuration
- ✅ **Input validation** - Prevents malicious input
- ✅ **Error handling** - No sensitive information leakage

## 📊 Monitoring & Analytics

### Vercel
- Built-in analytics
- Performance monitoring
- Error tracking

### Render
- Basic monitoring
- Logs available

### Railway
- Real-time logs
- Performance metrics

## 🚀 Next Steps After Deployment

1. **Test all endpoints** with your examples
2. **Share the live URL** with your team
3. **Set up monitoring** if needed
4. **Configure custom domain** (optional)
5. **Set up CI/CD** for automatic deployments

## 📞 Support

- **Vercel:** [vercel.com/support](https://vercel.com/support)
- **Render:** [render.com/docs](https://render.com/docs)
- **Railway:** [docs.railway.app](https://docs.railway.app)

---

## 🎯 Quick Deployment Checklist

- [ ] Code is working locally (`npm start`)
- [ ] All tests pass (`npm test`)
- [ ] Git repository is ready
- [ ] Chosen deployment platform
- [ ] Deployed successfully
- [ ] Tested all endpoints
- [ ] Shared live URL

**Happy Deploying! 🚀**
