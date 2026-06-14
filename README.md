# Smart Spaced-Repetition Vocab Builder

A full-stack MERN application that helps users build vocabulary using a spaced-repetition learning system.

## 🚀 Features

### ✅ Smart Word Ingestion

* Add vocabulary words from the UI
* Automatically fetches:

  * Definitions
  * Example sentences
* Uses free Dictionary API:

  * https://api.dictionaryapi.dev

### ✅ Review Mode

* Displays words due for review
* Reveal definition and example
* Review actions:

  * Got it right
  * Needs work

### ✅ Spaced Repetition Engine

* Needs work → review after 1 day
* Got it right → review after 3 days

### ✅ Dev Test Mode

* Enables fast testing lifecycle
* Review intervals become:

  * 1 minute
  * 3 minutes

### ✅ MERN Stack

* MongoDB
* Express.js
* React.js (Vite)
* Node.js

---

# 📁 Project Structure

```txt
smart-vocab-builder/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   │
│   ├── .env
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Backend Setup

## 1. Navigate to backend

```bash
cd backend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Create `.env`

Create file:

```txt
backend/.env
```

Add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/vocab-builder
```

## 4. Start backend server

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

---

# ⚙️ Frontend Setup

## 1. Navigate to frontend

```bash
cd frontend
```

## 2. Install dependencies

```bash
npm install
```

## 3. Start frontend

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# 🧠 Review Flow

## Review Mode

The app automatically checks for words whose:

```txt
nextReviewDate <= current date
```

These words appear in the Review Mode section.

---

# 🧪 Dev Mode

Dev Mode enables rapid testing.

## Normal Logic

| Action       | Review Time |
| ------------ | ----------- |
| Needs work   | 1 day       |
| Got it right | 3 days      |

## Dev Mode Logic

| Action       | Review Time |
| ------------ | ----------- |
| Needs work   | 1 minute    |
| Got it right | 3 minutes   |

This allows the reviewer to test the full lifecycle within a few minutes.

---

# 🏗️ Architecture Decisions

## 1. Service Layer

Dictionary API calls are isolated inside:

```txt
services/dictionaryService.js
```

This keeps controllers clean and improves separation of concerns.

---

## 2. MongoDB Schema Design

The schema includes:

* word
* definition
* example
* nextReviewDate
* reviewInterval

This supports spaced repetition and review filtering efficiently.

---

## 3. State Management

React hooks used:

* useState
* useEffect

Frontend updates instantly after:

* adding words
* reviewing words

---

# 🌐 API Endpoints

## Add Word

```http
POST /api/words
```

## Get All Words

```http
GET /api/words
```

## Get Review Words

```http
GET /api/words/review
```

## Review Word

```http
PUT /api/words/review/:id
```

---

# 📦 Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* Axios

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

---

# ✅ Completed Requirements

* Smart Word Ingestion
* Review Interface
* Spaced Repetition Logic
* Dev Test Mode
* Responsive UI
* MongoDB Integration
* Dictionary API Integration
* MERN Architecture

---

# 👨‍💻 Author

Rahul Sonwane
