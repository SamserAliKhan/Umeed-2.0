# 🗳️ Blockchain-Based Voting System

A secure and transparent voting system built using **Ethereum Blockchain**, **Truffle**, **Ganache CLI**, and a **React (Vite) frontend**.

---

## 📌 Project Overview

This project implements a decentralized voting system where:

* ✅ Votes are securely stored on blockchain
* ✅ One person can vote only once
* ✅ Candidates are added dynamically via Admin Panel
* ✅ Hybrid model: Blockchain + Frontend (localStorage)

---

## 🛠️ Tech Stack

### 🔗 Blockchain

* Solidity
* Truffle
* Ganache CLI

### 💻 Frontend

* React (Vite)
* Web3.js

### 🧰 Tools

* Node.js (v18 & v20)
* NVM (Node Version Manager)

---

## ⚙️ Prerequisites

Install the following:

### 1. Node.js (via NVM)

* Node **v18.x** → Blockchain (Truffle)
* Node **v20.x** → Frontend (Vite)

### 2. NVM

Install Node Version Manager

### 3. Truffle

```bash
npm install -g truffle
```

### 4. Ganache CLI

```bash
npm install -g ganache
```

---

# 🚀 How to Run the Project

---

## 🧱 PART 1: BLOCKCHAIN SETUP

---

### 📁 Step 1: Navigate to blockchain folder

```bash
cd blockchain
```

---

### 🔄 Step 2: Use Node 18

```bash
nvm use 18
```

---

## ⚡ STEP 3: USE 3 TERMINALS (IMPORTANT)

---

### 🟢 Terminal 1 — Start Ganache

```bash
ganache
```

👉 Runs blockchain at:

```text
http://127.0.0.1:8545
```

---

### 🔵 Terminal 2 — Deploy Contracts

```bash
truffle migrate --reset
```

👉 This will:

* Compile contracts
* Deploy Election contract
* Generate new contract address

---

## 📦 STEP 4: COPY ABI (VERY IMPORTANT)

After deployment:

Copy:

```text
blockchain/build/contracts/Election.json
```

Paste into:

```text
frontend/src/abis/Election.json
```

👉 This step is **mandatory** after every deployment.

---

## 💻 PART 2: FRONTEND SETUP

---

### 📁 Step 1: Navigate to frontend

```bash
cd ../frontend
```

---

### 🔄 Step 2: Use Node 20

```bash
nvm use 20
```

---

### 📦 Step 3: Install dependencies

```bash
npm install
```

---

### 🟣 Terminal 3 — Run Frontend

```bash
npm run dev
```

---

### 🌐 Open Application

```text
http://localhost:5173
```

---

# 🔁 FULL WORKFLOW (QUICK SUMMARY)

```text
Terminal 1 → ganache
Terminal 2 → truffle migrate --reset
           → copy Election.json
Terminal 3 → npm run dev
```

---

# ⚠️ Important Notes

### 📌 Always copy Election.json AFTER:

* Running `truffle migrate --reset`
* Any contract changes

---

### ⚙️ Truffle Configuration (IMPORTANT)

Ensure your `truffle-config.js` matches Ganache:

```js
development: {
  host: "127.0.0.1",
  port: 8545,
  network_id: "*",
}
```

---

### 🧹 If facing issues:

Clear browser storage:

```js
localStorage.clear()
```

---

### 🔄 Restart frontend after copying ABI

---

# 🧠 Architecture

```text
Admin Panel → Adds candidate
        ↓
Blockchain → Stores name + votes
        ↓
Frontend → Stores extra data (localStorage)
        ↓
Voting Page → Matches & displays full data
```

---

# 🔐 Key Features

* One person → One vote
* Tamper-proof blockchain storage
* Dynamic candidate management
* Secure voting system
* Transaction-based verification

---

# 🚀 Future Enhancements

* Aadhaar API integration
* Live results dashboard
* Graphical vote analysis
* Public blockchain deployment

# 🔐 Authentication & Backend Service

This backend service powers the authentication and user management system for the Blockchain-Based Voting System.

It handles:

- ✅ User Registration
- ✅ User Login
- ✅ OTP Generation & Verification
- ✅ JWT Authentication
- ✅ MongoDB User Storage
- ✅ Fast2SMS Integration
- ✅ Aadhaar-linked User Management

---

# 🛠️ Tech Stack

## 💻 Backend
- Node.js
- Express.js

## 🗄️ Database
- MongoDB
- Mongoose

## 🔑 Authentication
- JWT (JSON Web Tokens)
- bcrypt

## 📲 OTP Service
- Fast2SMS API

## 🧰 Utilities & Middleware
- dotenv
- cors
- cookie-parser
- nodemon

---

# ⚙️ Prerequisites

Install the following before running the backend:

## 1. Node.js
Recommended version:

bash
Node v20

## 2. MongoDB

Install MongoDB locally  
OR use MongoDB Atlas.

---

## 3. Fast2SMS Account

Create account:

https://www.fast2sms.com

Recharge wallet with minimum ₹100 to enable API access.

---

# 📦 Installation

## Step 1 — Navigate to backend folder

```bash
cd backend/auth
```

---

## Step 2 — Install dependencies

```bash
npm install
```

---

# 📄 Environment Variables

Create a `.env` file inside the backend folder.

Example:

```env
PORT=5001

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

COOKIE_SAMESITE=None

NODE_ENV=false
```

---

# 🚀 Running the Backend

## Development Mode

```bash
npm run dev
```

OR

```bash
nodemon authservice.js
```

---

# 🌐 Backend URL

```text
http://localhost:5001
```

---

# 📡 API Endpoints

## 🔑 Authentication Routes

### Register User

```http
POST /auth/signup
```

### Login User

```http
POST /auth/login
```

---

## 📲 OTP Routes

### Send OTP

```http
POST /authOTP/otp/send
```

### Verify OTP

```http
POST /authOTP/otp/verify
```

---

# 📥 Sample Request Bodies

## Signup

```json
{
  "username": "627469750807",
  "phoneNumber": "9080364325",
  "age": 21,
  "adharID": "627469750807",
  "email": "9080364325@umeed.com",
  "password": "9080364325"
}
```

---

## Login

```json
{
  "email": "9080364325@umeed.com",
  "password": "9080364325"
}
```

---

## Send OTP

```json
{
  "mobileNumber": "9080364325"
}
```

---

## Verify OTP

```json
{
  "mobileNumber": "9080364325",
  "otp": "1234"
}
```

---

# 🔄 Authentication Flow

```text
User Registers
        ↓
User Logs In
        ↓
OTP Sent to Mobile
        ↓
OTP Verification
        ↓
JWT Token Generated
        ↓
User Authenticated
```

---

# 🔐 Security Features

- Password hashing using bcrypt
- JWT-based authentication
- HTTP-only cookies
- OTP verification
- Aadhaar-linked authentication
- MongoDB secure storage

---

# ⚠️ Important Notes

Restart backend after:

- Changing `.env`
- Updating routes
- Modifying CORS settings

---

## CORS Configuration

Ensure frontend URL matches:

```js
origin: "http://localhost:5173"
```

---

# 🧹 Common Issues & Fixes

## OTP Not Sending

- Verify Fast2SMS wallet balance
- Ensure API key is valid
- Restart backend server

---

## MongoDB Connection Failed

Check:

```env
MONGO_URI
```

is correct.

---

## CORS Error

Ensure backend contains:

```js
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
```

# 🧠 Face Recognition Service

This microservice provides AI-powered facial authentication for the Blockchain-Based Voting System.

It handles:

- ✅ Face Registration
- ✅ Face Verification
- ✅ Aadhaar-linked Face Matching
- ✅ Facial Embedding Generation
- ✅ MongoDB Embedding Storage
- ✅ AI-based Authentication

---

# 🛠️ Tech Stack

## 🤖 AI & Face Recognition
- Python
- face_recognition
- dlib
- NumPy

## ⚡ Backend Framework
- FastAPI
- Uvicorn

## 🗄️ Database
- MongoDB

## 🧰 Utilities
- python-multipart
- pymongo

---

# ⚙️ Prerequisites

Install the following:

- Python 3.10+
- MongoDB

---

# 📦 Installation

## Step 1 — Navigate to face recognition folder

bash
cd face-recognition

---

## Step 2 — Create Virtual Environment

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

---

### Linux / Mac

```bash
python -m venv venv
source venv/bin/activate
```

---

## Step 3 — Install Dependencies

```bash
pip install -r requirements.txt
```

---

# 📄 requirements.txt

```txt
fastapi
uvicorn
face_recognition
numpy
pymongo
python-multipart
```

---

# 🚀 Running the Service

```bash
uvicorn main:app --reload
```

---

# 🌐 Service URL

```text
http://127.0.0.1:8000
```

---

# 📡 API Endpoints

## 📸 Register Face

```http
POST /register-face
```

### Parameters

| Parameter | Type |
|---|---|
| aadhaar | string |
| live_file | image |

---

## ✅ Verify Face

```http
POST /verify-face
```

### Parameters

| Parameter | Type |
|---|---|
| aadhaar | string |
| live_file | image |

---

# 🔄 Face Verification Flow

```text
User Uploads Face
        ↓
Face Embedding Generated
        ↓
Embedding Stored in MongoDB
        ↓
User Attempts Verification
        ↓
New Face Embedding Generated
        ↓
AI Comparison Performed
        ↓
Face Matched / Rejected
```

---

# 🔐 Security Features

- Aadhaar hashing
- AI-powered face comparison
- Embedding-based verification
- Duplicate prevention
- Secure MongoDB storage

---

# ⚠️ Important Notes

## Ensure Camera Permissions Are Enabled

The browser must allow webcam access.

---

## Verification Tips

- Use proper lighting
- Ensure face is clearly visible
- Avoid blurry webcam captures

---

## Restart FastAPI After Changes

```bash
uvicorn main:app --reload
```

---

# 🧹 Common Issues & Fixes

## No Face Detected

- Improve lighting
- Keep face centered
- Remove blur

---

## MongoDB Connection Failed

Ensure MongoDB service is running.

---

## Port Already In Use

Run on another port:

```bash
uvicorn main:app --reload --port 8001
```

---

# 📄 License

This project is developed for educational purposes.
