README.md# 📱 React Native Expo Application

This project is a React Native mobile application built using **Expo** with a local backend server setup.  
Follow the guide below to correctly configure environment files, start the project, and connect your device.

---

## 🚀 Project Structure

project-root/
│
├── app/ # Frontend (React Native with Expo)
│ ├── .env # Frontend environment variables
│ └── ...
│
├── server/ # Backend (Node.js / Express)
│ ├── .env # Backend environment variables
│ └── ...
│
└── README.md

---

## ⚙️ Environment Setup

### 🧩 1. Frontend (Expo App)
Create an `.env` file inside the **app** folder:

    
Example:
```env
API_URL=http://YOUR_SYSTEM_IP:8787
ENV=development
⚠️ Do not use localhost or 127.0.0.1 for API URLs.
Instead, use your system’s IP address (e.g., 192.168.0.105) because your device/emulator runs separately from your computer.

To find your IP:

Windows: run ipconfig

Mac/Linux: run ifconfig
⚙️ 2. Backend (Server)

Create another .env file inside the server folder:

server/.env


PORT=0000
DB_URL=mongodb:API KEY

Running the Application
🖥️ Start the Backend Server

Open a terminal in the server directory and run:

npm install
npm run start

Server RUN 

npm run dev
