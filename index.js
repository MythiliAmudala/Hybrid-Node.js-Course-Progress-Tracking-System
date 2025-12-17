// index.js

const express = require('express');
const readline = require('readline');
const app = express();
app.use(express.json());

//  REAL-WORLD DATA 

const academy = { name: 'Education Academy' };

// Users can now be CREATED dynamically
const users = {
  u1: { name: 'Ravi Kumar', email: 'ravi@gmail.com' },
  u2: { name: 'Ananya Sharma', email: 'ananya@gmail.com' }
};

const courses = {
  js_basics: {
    name: 'JavaScript Basics',
    lessons: [
      { id: 'js1', title: 'Variables & Data Types', duration: '12 min' },
      { id: 'js2', title: 'Operators & Conditions', duration: '15 min' },
      { id: 'js3', title: 'Loops', duration: '18 min' },
      { id: 'js4', title: 'Functions & Scope', duration: '20 min' }
    ]
  },
  react_beginners: {
    name: 'React for Beginners',
    lessons: [
      { id: 'r1', title: 'Intro to React', duration: '10 min' },
      { id: 'r2', title: 'Components & Props', duration: '14 min' },
      { id: 'r3', title: 'State & Events', duration: '16 min' }
    ]
  }
};

//STORAGE 

const enrollments = new Set();       // userId_courseId
const completions = new Set();       // userId_courseId_lessonId

//DUMMY DATA 

function loadDummyData() {
  enrollments.add('u1_js_basics');
  completions.add('u1_js_basics_js1');
  completions.add('u1_js_basics_js2');

  enrollments.add('u2_js_basics');
  enrollments.add('u2_react_beginners');
  completions.add('u2_react_beginners_r1');
  completions.add('u2_react_beginners_r2');
  completions.add('u2_react_beginners_r3');

  console.log('✔ Dummy users & progress loaded');
}
loadDummyData();

//API

app.get('/', (req, res) => {
  res.send('Education Academy – Course Progress API');
});

app.get('/users/:userId/courses/:courseId/progress', (req, res) => {
  const { userId, courseId } = req.params;

  if (!users[userId]) return res.status(404).json({ error: 'User not found' });
  if (!courses[courseId]) return res.status(404).json({ error: 'Course not found' });

  if (!enrollments.has(`${userId}_${courseId}`)) {
    return res.status(403).json({ error: 'User not enrolled' });
  }

  const lessons = courses[courseId].lessons.map(l => ({
    ...l,
    completed: completions.has(`${userId}_${courseId}_${l.id}`)
  }));

  const done = lessons.filter(l => l.completed).length;

  res.json({
    academy: academy.name,
    user: users[userId],
    course: courses[courseId].name,
    lessons,
    progress: `${Math.round((done / lessons.length) * 100)}%`
  });
});

app.get('/__status', (req, res) => {
  res.json({
    academy: academy.name,
    users,
    courses,
    enrollments: Array.from(enrollments),
    completions: Array.from(completions),
    totalUsers: Object.keys(users).length,
    totalEnrollments: enrollments.size,
    totalCompletions: completions.size,
    timestamp: new Date().toLocaleString()
  });
});

//TERMINAL (CLI)

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function menu() {
  console.log('\n=== TERMINAL MENU ===');
  console.log('1. Create new user');
  console.log('2. Enroll user to course');
  console.log('3. Complete lesson');
  console.log('4. View progress');
  console.log('0. Exit');
}

function startCLI() {
  menu();
  rl.question('Choose option: ', choice => {

    // CREATE USER
    if (choice === '1') {
      rl.question('UserId (ex: u3): ', id => {
        rl.question('Name: ', name => {
          rl.question('Email: ', email => {
            users[id] = { name, email };
            console.log('✔ User created');
            startCLI();
          });
        });
      });
    }

    // ENROLL
    else if (choice === '2') {
      rl.question('UserId: ', u => {
        rl.question('CourseId (js_basics/react_beginners): ', c => {
          enrollments.add(`${u}_${c}`);
          console.log('✔ Enrolled');
          startCLI();
        });
      });
    }

    // COMPLETE LESSON
    else if (choice === '3') {
      rl.question('UserId: ', u => {
        rl.question('CourseId: ', c => {
          rl.question('LessonId: ', l => {
            completions.add(`${u}_${c}_${l}`);
            console.log('✔ Lesson completed');
            startCLI();
          });
        });
      });
    }

    // VIEW PROGRESS
    else if (choice === '4') {
      rl.question('UserId: ', u => {
        rl.question('CourseId: ', c => {
          const lessons = courses[c].lessons;
          let done = 0;
          lessons.forEach(ls => {
            if (completions.has(`${u}_${c}_${ls.id}`)) done++;
          });
          console.log(`Progress: ${done}/${lessons.length}`);
          startCLI();
        });
      });
    }

    // EXIT
    else {
      console.log('\n✔ Terminal session ended');
      console.log('➡ Open browser to see FINAL updated data:');
      console.log('http://localhost:3000/__status');
      rl.close();
    }
  });
}

//SERVER

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\nServer running at http://localhost:${PORT}`);
  console.log('Terminal interaction enabled');
  startCLI();
});
