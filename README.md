# Assignment-1 Solution (Node.js + Express)

## Problem 1 – Count Unique Elements
File: `dsa.js`  
Run: `npm run dsa` → shows test cases  
Uses JavaScript `Set` → O(n) time.

## Problem 2 – Course Enrollment APIs
File: `index.js`  
Run: `npm start`

### Endpoints
- `POST /courses/:courseId/enroll` → `{ "userId": "u1" }`
- `POST /courses/:courseId/lessons/:lessonId/complete` → `{ "userId": "u1" }` (idempotent)
- `GET /users/:userId/courses/:courseId/progress`

### Rules Implemented
- User can enroll only once (400 if already enrolled)
- Lesson completion is idempotent
- Progress = (completed / total) × 100

### Sample Flow
```bash
# Enroll
curl -X POST -H "Content-Type: application/json" -d '{"userId":"u1"}' http://localhost:3000/courses/course1/enroll

# Complete 2 lessons
curl -X POST -H "Content-Type: application/json" -d '{"userId":"u1"}' http://localhost:3000/courses/course1/lessons/l1/complete
curl -X POST -H "Content-Type: application/json" -d '{"userId":"u1"}' http://localhost:3000/courses/course1/lessons/l2/complete

# Check progress (50%)
curl http://localhost:3000/users/u1/courses/course1/progress