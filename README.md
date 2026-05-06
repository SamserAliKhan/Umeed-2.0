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

```bash
Node v20




---

# Face Recognition `README.md`

```markdown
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

```bash
cd face-recognition

---

# 📄 License

This project is for educational purposes.
