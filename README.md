# Task Manager (Full-Stack Beginner Project)

## Overview
A simple full-stack Task Manager app with user authentication (register/login), built with:
- Backend: Node.js, Express, MongoDB (Mongoose), JWT auth
- Frontend: React (plain) with simple CSS
- Run locally on Windows (instructions below)

## Contents
- backend/  -> API server
- frontend/ -> React app

## Windows setup (MongoDB)
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install using the MSI installer. During installation, select "Complete".
3. Start MongoDB:
   - If installed as a Service, it should start automatically.
   - Or run (PowerShell as Admin):
     ```
     "C:\Program Files\MongoDB\Server\<version>\bin\mongod.exe" --dbpath "C:\data\db"
     ```
     (Create folder C:\data\db if not exists)
4. Verify with:
   ```
   "C:\Program Files\MongoDB\Server\<version>\bin\mongo.exe"
   ```

## Backend - Run
1. Open a terminal, go to `/backend`
2. Copy `.env.example` to `.env` and update if needed:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/taskdb
   JWT_SECRET=your_jwt_secret
   ```
3. Install deps:
   ```
   npm install
   ```
4. Start server:
   ```
   npm start
   ```
Server runs at http://localhost:5000

## Frontend - Run
1. Open a terminal, go to `/frontend`
2. Install deps:
   ```
   npm install
   ```
3. Start:
   ```
   npm start
   ```
Frontend runs at http://localhost:3000

## GitHub
- Create a repo and push this folder.
- Add `.gitignore` for node_modules and .env files.

## Notes
- This project uses a local MongoDB instance for simplicity.
- Feel free to replace MongoDB connection with Atlas for cloud DB.
