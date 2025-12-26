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

## 🎭 HACKATHON DEMO FLOW

### Phase 1: Introduction (1 min)
"We built AMEP - an Adaptive Mastery and Engagement Platform that personalizes learning based on student performance."

### Phase 2: Teacher View (2 min)
1. Login as teacher
2. Show analytics dashboard
3. Create a new assignment (live)
4. Show student difficulty distribution
5. Create an engagement poll

### Phase 3: Student View (3 min)
1. Login as student
2. Show current difficulty level
3. Take an assignment
4. **Submit and show ADAPTIVE LOGIC in action**:
   - Score 85% → Next assignment: HARD ✨
   - Explain the algorithm
5. Answer engagement poll

### Phase 4: Return to Teacher (1 min)
1. Show updated analytics
2. Show poll results visualization
3. Highlight real-time adaptation

### Phase 5: Technical Explanation (1 min)
"Our adaptive engine uses a score-based algorithm:
- ≥80% → Hard
- ≥50% → Medium
- <50% → Easy

This ensures students are always challenged at the right level."

---

## 🎨 PRESENTATION TIPS

### Key Selling Points
1. **Adaptive Learning**: Real-time difficulty adjustment
2. **Engagement Tracking**: Polls measure student sentiment
3. **Teacher Insights**: Performance analytics at a glance
4. **Simple Architecture**: Clean, maintainable codebase

### What Makes This Stand Out
- **Visual feedback**: Difficulty badges, color coding
- **Real-time updates**: See adaptivity in action
- **Clean UI**: Professional, judge-friendly design
- **Complete flow**: End-to-end student-teacher interaction

### Technical Highlights for Judges
- MVC architecture
- RESTful API design
- Session-based auth (no JWT complexity)
- Mongoose relationships
- React component reusability

---

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

**Port Already in Use**
- Backend: Change PORT in `.env`
- Frontend: Change in `package.json` proxy

**CORS Errors**
- Verify `withCredentials: true` in axios config
- Check CORS origin in `server.js`

**Session Not Persisting**
- Clear browser cookies
- Check session configuration in `server.js`

---

## 📈 Post-Hackathon Enhancements
Done
Ideas to mention if judges ask:
1. Real-time collaboration features
2. AI-powered question generation
3. Spaced repetition algorithm
4. Parent dashboard
5. Progress gamification
6. Mobile app version
7. Integration with LMS platforms

---

## 🎯 Success Metrics

What to highlight:
- **Adaptivity**: Students always get appropriate difficulty
- **Engagement**: Poll participation rates
- **Performance**: Average score improvements over time
- **Teacher efficiency**: Quick assignment creation + analytics

**Good luck! 🚀**