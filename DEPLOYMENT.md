# Deployment Guide

## Prerequisites
1. MongoDB Atlas account (free): https://www.mongodb.com/cloud/atlas
2. GitHub account
3. Vercel/Render account (free)

## Step 1: Setup MongoDB Atlas
1. Create free cluster at mongodb.com/cloud/atlas
2. Create database user
3. Whitelist IP: 0.0.0.0/0 (allow all)
4. Get connection string
5. Replace in backend `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cookofy
   JWT_SECRET=your_secret_key_here
   PORT=5000
   ```

## Step 2: Deploy Backend (Vercel)

```bash
cd backend
npm install -g vercel
vercel login
vercel
```

Follow prompts:
- Project name: cook-o-fy-backend
- Add environment variables when prompted

Copy the deployment URL (e.g., https://cook-o-fy-backend.vercel.app)

## Step 3: Update Frontend API URLs

Replace all `http://localhost:5000` with your backend URL in:
- `frontend/src/pages/Search.js`
- `frontend/src/pages/IngredientSearch.js`
- `frontend/src/pages/RecipeList.js`
- `frontend/src/pages/RecipeDetail.js`
- `frontend/src/pages/UploadRecipe.js`
- `frontend/src/pages/AdminDashboard.js`
- `frontend/src/pages/Login.js`

Or use environment variable:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

## Step 4: Deploy Frontend (Vercel)

```bash
cd frontend
vercel
```

## Step 5: Add Sample Data

```bash
# Update backend/sampleData.js with MongoDB Atlas URI
node backend/sampleData.js
node backend/createAdmin.js
```

## Alternative: Deploy on Render

1. Push code to GitHub
2. Go to render.com
3. New Web Service → Connect GitHub repo
4. Backend settings:
   - Root: `backend`
   - Build: `npm install`
   - Start: `npm start`
   - Add environment variables
5. New Static Site → Connect GitHub repo
6. Frontend settings:
   - Root: `frontend`
   - Build: `npm install && npm run build`
   - Publish: `build`

## Environment Variables (Backend)
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

## Post-Deployment
1. Test login with admin credentials
2. Upload sample recipes
3. Test all features

## Admin Credentials
- Email: admin@cookofy.com
- Password: admin123
