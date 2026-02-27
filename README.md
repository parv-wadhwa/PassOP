# 🔐 PassOP – Full Stack Password Manager

PassOP is a full-stack Password Manager web application built using the MERN stack.  
It allows users to securely store, edit, delete, and manage their passwords with a clean and responsive UI.

---

## 🚀 Live Features

- 🔑 Add new passwords
- ✏ Edit existing passwords
- 🗑 Delete passwords
- 📋 Copy credentials to clipboard
- 👁 Toggle password visibility
- 🔔 Toast notifications
- 🌐 REST API integration
- 💾 Persistent storage using MongoDB
- 🎨 Clean UI with Navbar & Footer

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- React Hooks (useState, useEffect, useRef)
- React Toastify
- UUID
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Body Parser
- CORS

---

## 📂 Project Structure
password-manager/
│
├── backend/
│ ├── node_modules/
│ ├── .env
│ ├── package.json
│ ├── package-lock.json
│ └── server.js
│
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── Footer.jsx
│ │ └── Manager.jsx
│ ├── App.jsx
│ ├── App.css
│ ├── index.css
│ └── main.jsx
│
├── index.html
├── vite.config.js
├── package.json
└── README.md

⚙ Installation Guide

1️⃣ Clone Repository

```bash
- git clone https://github.com/your-username/passop.git
- cd passop

2️⃣ Setup Backend
cd backend
npm install
node server.js

Server runs at:
http://localhost:3000

3️⃣ Setup Frontend
cd ..
npm install
npm run dev

Frontend runs at:
http://localhost:5173

📡 API Endpoints
Get All Passwords
GET /
POST /
Content-Type: application/json

Delete Password
DELETE /
Content-Type: application/json

🧠 How It Works
- React frontend sends HTTP requests using Fetch API.

- Express backend handles API routes.

- MongoDB stores password data.

- UUID ensures unique password IDs.

- State updates instantly reflect changes in UI.

