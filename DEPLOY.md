# Deploying PrepPilot

Architecture: **MongoDB Atlas** (database) + **Render** (API) + **Vercel** (website).

## 1. Atlas
Network Access > Add IP Address > Allow access from anywhere (0.0.0.0/0). Render uses changing IPs.

## 2. API on Render
1. render.com > New > Web Service > connect this GitHub repo.
2. Root Directory: `server`. Build Command: `npm install`. Start Command: `npm start`.
3. Environment variables:
   - `NODE_ENV` = `production`
   - `MONGO_URI` = your Atlas connection string (ends with `/preppilot`)
   - `JWT_SECRET` = a long random string (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `CLIENT_URL` = your Vercel URL, e.g. `https://preppilot.vercel.app` (no trailing slash; add more origins separated by commas)
4. Deploy, then open `https://<your-service>.onrender.com/api/health`. It should return `{"success":true,...}`.

## 3. Website on Vercel
1. vercel.com > Add New > Project > import this repo.
2. Root Directory: `client`. Framework: Vite (auto-detected).
3. Environment variable: `VITE_API_URL` = `https://<your-service>.onrender.com/api`
4. Deploy. Copy the Vercel URL into `CLIENT_URL` on Render if it differs, then redeploy the API.

Notes: Render's free plan sleeps after inactivity, so the first request can take about 30 seconds.
Never commit `.env` files.
