# JAMB CBT Preparation Platform

A full-stack web application for JAMB CBT exam preparation with activation pins, timed exams, and admin management.

## Features

- **Landing Page**: Modern design with hero section and features
- **Activation System**: Pin-based account activation (₦1000 per pin, one-time use)
- **User Registration**: After valid pin, create account with subjects
- **Student Dashboard**: View subjects, start exams, see scores
- **CBT Exam Interface**: Real exam environment with timer, navigation panel
- **Admin Dashboard**: Manage pins, users, questions, view stats

## Tech Stack

- **Frontend**: React with React Router
- **Backend**: Node.js with Express
- **Database**: MongoDB
- **Authentication**: JWT

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../jamb-app
   npm install
   ```

2. **Start MongoDB**:
   Make sure MongoDB is running on localhost:27017

3. **Seed Database**:
   ```bash
   cd backend
   node seed.js
   ```

4. **Start Servers**:
   ```bash
   # Backend (Terminal 1)
   cd backend
   npm run dev

   # Frontend (Terminal 2)
   cd jamb-app
   npm run dev
   ```

5. **Access the App**:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

## Admin Access

- Email: admin@jamb.com
- Password: admin123
- Access: http://localhost:5173/admin

## Sample Data

- 100 activation pins generated
- Sample questions in English, Mathematics, Physics
- Admin account created

## Project Structure

```
jamb-cbt-platform/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── seed.js
└── jamb-app/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── App.jsx
    └── public/
```