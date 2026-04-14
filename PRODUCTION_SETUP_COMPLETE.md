# 🚀 PRODUCTION LEVEL SETUP GUIDE

## 📋 Complete Setup Steps

---

## **1️⃣ LOCAL MONGODB SETUP**

### **Windows पर MongoDB Install करो:**

#### Option A: Using Chocolatey (Recommended)
```powershell
# Admin mode में terminal खोलो
choco install mongodb-community
```

#### Option B: Direct Download
```
1. https://www.mongodb.com/try/download/community पर जाओ
2. Windows version download करो
3. Install करो (default settings)
4. MongoDB Compass भी install करो
```

#### MongoDB Start करो:
```powershell
# Service शुरू करो:
net start MongoDB

# या manually:
mongod --dbpath "C:\data\db"
```

#### Verify करो:
```powershell
mongo --version
```

---

## **2️⃣ MONGODB COMPASS (Visual Manager)**

### Installation:
```
1. Download: https://www.mongodb.com/products/compass
2. Install करो
```

### Connect करो:
```
Connection String: mongodb://localhost:27017
Click "Connect"
```

### Database बनाओ:
```
1. Right-click → Create Database
2. Name: careconnect
3. Collection: users, doctors, appointments, etc.
```

---

## **3️⃣ BACKEND CONFIGURATION**

### `.env` file (Development):
```
MONGO_URI=mongodb://localhost:27017/careconnect
NODE_ENV=development
PORT=3001
JWT_SECRET=dev_secret_key_min_32_chars
```

### `.env.production` file:
```
MONGO_URI=mongodb://localhost:27017/careconnect
NODE_ENV=production
PORT=3001
JWT_SECRET=prod_secret_key_min_32_chars_very_secure
```

### Start Backend:
```bash
# Development:
npm run dev

# Production:
npm run prod
```

---

## **4️⃣ FRONTEND CONFIGURATION**

### All 3 Frontend Apps (.env):
```
VITE_API_URL=http://localhost:3001
VITE_ENVIRONMENT=development
```

### Production (.env.production):
```
VITE_API_URL=https://api.yourdomain.com
# या local:
VITE_API_URL=http://localhost:3001
VITE_ENVIRONMENT=production
```

---

## **5️⃣ RUN APPLICATIONS**

### Option 1: Individual Commands
```bash
# Terminal 1 - Backend
cd CareConnect-backend
npm run dev

# Terminal 2 - User App
cd CareConnect-User-main
npm run dev

# Terminal 3 - Doctor Portal
cd CareConnectDoctors-main
npm run dev

# Terminal 4 - Admin Panel
cd CareConnect-Admin
npm run dev
```

### Option 2: Batch Scripts (Recommended)
```bash
# Development mode (Hot reload):
start-development.bat

# Production mode (Optimized):
start-production.bat
```

---

## **6️⃣ DATABASE COLLECTIONS**

### Create Collections in MongoDB Compass:

#### **Users Collection:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "phone": "string",
  "role": "user|doctor|admin",
  "verified": "boolean",
  "createdAt": "date"
}
```

#### **Doctors Collection:**
```json
{
  "user_id": "ObjectId",
  "specialization": "string",
  "experience": "number",
  "qualification": "string",
  "hospital": "string",
  "availability": "array",
  "rating": "number",
  "verified": "boolean"
}
```

#### **Appointments Collection:**
```json
{
  "user_id": "ObjectId",
  "doctor_id": "ObjectId",
  "appointment_date": "date",
  "time_slot": "string",
  "status": "pending|completed|cancelled",
  "notes": "string",
  "createdAt": "date"
}
```

---

## **7️⃣ PRODUCTION DEPLOYMENT**

### Build For Production:
```bash
# Backend (Node.js):
npm run build

# User App:
cd CareConnect-User-main
npm run build

# Doctor Portal:
cd CareConnectDoctors-main
npm run build

# Admin Panel:
cd CareConnect-Admin
npm run build
```

### Deploy Options:

#### **Option A: Heroku**
```bash
# Backend ko Heroku पर deploy करो
heroku login
heroku create careconnect-api
git push heroku main
```

#### **Option B: Railway**
```bash
# Backend के लिए
railway init
railway deploy
```

#### **Option C: VPS/Server**
```bash
# Ubuntu/Debian server पर:
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs
npm install -g pm2
pm2 start src/index.js --name "careconnect-api"
```

---

## **8️⃣ MONGODB ATLAS (Cloud Database)**

### Agar MongoDB Cloud चाहो:

```
1. https://www.mongodb.com/cloud/atlas पर signup करो
2. Create Cluster करो
3. Connection string copy करो
4. .env में paste करो:

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/careconnect?retryWrites=true&w=majority
```

---

## **9️⃣ TESTING**

### API Testing करो:
```bash
# Backend running है या नहीं check करो:
curl http://localhost:3001/

# Expected Response:
{
  "success": true,
  "message": "CareConnect Backend API running",
  "version": "1.0.0"
}
```

### Frontend Testing:
```
- User App: http://localhost:5173
- Doctor Portal: http://localhost:5174
- Admin Panel: http://localhost:5175
```

---

## **🔟 PRODUCTION CHECKLIST**

- [ ] MongoDB local या Atlas में connected है
- [ ] All `.env.production` files configured हैं
- [ ] Backend `npm run prod` से चल रहा है
- [ ] All frontends production build में हैं
- [ ] HTTPS enabled है (Production में)
- [ ] JWT_SECRET strong है
- [ ] Database backups auto हो रहे हैं
- [ ] Error logging configured है
- [ ] Rate limiting enabled है
- [ ] CORS properly configured है

---

## 📞 Quick Commands

```bash
# Start all services (Development):
start start-development.bat

# Start all services (Production):
start start-production.bat

# MongoDB start:
net start MongoDB

# Check Backend:
curl http://localhost:3001

# Access MongoDB Compass:
mongodb compass

# View Logs:
tail -f logs/app.log
```

---

**All Set! 🎉 Ab Production-Level है!**
