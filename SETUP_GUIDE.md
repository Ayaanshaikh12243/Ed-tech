# AMEP - Setup & Demo Guide

## 🚀 Quick Setup

### Backend Setup

```bash
cd amep-backend
npm install
```

Create `.env` file:
```
MONGO_URI=mongodb://localhost:27017/amep
SESSION_SECRET=amep-secret-key-2024
PORT=5000
```

Start MongoDB:
```bash
mongod
```

Start backend:
```bash
npm run dev
```

### Frontend Setup

```bash
cd amep-frontend
npm install
npm start
```

---

## 📊 Creating Demo Data

### Using MongoDB Shell or Compass

#### 1. Create Teacher Account
```javascript
db.users.insertOne({
  name: "Ms. Johnson",
  email: "teacher@amep.com",
  password: "password",
  role: "teacher",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

#### 2. Create Student Accounts
```javascript
db.users.insertMany([
  {
    name: "Alice Smith",
    email: "student@amep.com",
    password: "password",
    role: "student",
    currentDifficulty: "medium",
    lastScore: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Bob Jones",
    email: "bob@amep.com",
    password: "password",
    role: "student",
    currentDifficulty: "easy",
    lastScore: 45,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Carol Chen",
    email: "carol@amep.com",
    password: "password",
    role: "student",
    currentDifficulty: "hard",
    lastScore: 92,
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
```

#### 3. Create Sample Assignments

First, get the teacher's ObjectId:
```javascript
db.users.findOne({email: "teacher@amep.com"})
```

Then create assignments (replace TEACHER_ID with actual ObjectId):
```javascript
db.assignments.insertMany([
  {
    title: "Basic JavaScript Concepts",
    description: "Test your understanding of JavaScript fundamentals",
    difficulty: "easy",
    maxScore: 100,
    createdBy: ObjectId("TEACHER_ID"),
    questions: [
      {
        questionText: "What does 'let' keyword do in JavaScript?",
        correctAnswer: "declares a variable",
        points: 50
      },
      {
        questionText: "What is the output of 2 + '2' in JavaScript?",
        correctAnswer: "22",
        points: 50
      }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "Intermediate JavaScript",
    description: "Arrays, Objects, and Functions",
    difficulty: "medium",
    maxScore: 100,
    createdBy: ObjectId("TEACHER_ID"),
    questions: [
      {
        questionText: "What method adds an item to the end of an array?",
        correctAnswer: "push",
        points: 50
      },
      {
        questionText: "What keyword is used to define a function?",
        correctAnswer: "function",
        points: 50
      }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "Advanced JavaScript",
    description: "Closures, Promises, and Async/Await",
    difficulty: "hard",
    maxScore: 100,
    createdBy: ObjectId("TEACHER_ID"),
    questions: [
      {
        questionText: "What is a closure in JavaScript?",
        correctAnswer: "function with access to outer scope",
        points: 50
      },
      {
        questionText: "What does async/await help with?",
        correctAnswer: "asynchronous programming",
        points: 50
      }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
```

---

