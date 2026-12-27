# Data contract
Stored in LocalStorage as `lms.<key>`. Read and write only through `StorageManager`. Every record has an `id`.
Change a shape only after telling the team.

| Key | Fields |
|---|---|
| users | fullName, email, password, role (admin, instructor, ta, student), isActive, phone, imageUrl, contact |
| categories | name, description |
| courses | title, description, categoryId, instructorId, taIds[], taCanGrade, capacity, startDate, endDate, image, isPublished |
| enrollments | studentId, courseId, date, status (pending, approved, rejected) |
| modules | courseId, title, description, order |
| lessons | moduleId, title, description, order, content, videoUrl, pdfUrl, links[], duration |
| progress | studentId, lessonId, completedAt |
| assignments | courseId, title, description, deadline, maxGrade, links[] |
| submissions | assignmentId, studentId, answer, url, submittedAt, feedback, proposedGrade, grade, isPublished |
| exams | courseId, title, duration, start, end, instructions, questions[{id, type, prompt, options[], correct, marks}] |
| attempts | examId, studentId, answers, startedAt, submittedAt, score, isPublished |
| announcements | courseId (null means everyone), title, message, date, status |
| notifications | userId, type, text, date, isRead |
| questions | courseId, lessonId, studentId, text, reply, repliedBy, date |
| issues | courseId, studentId, taId, type, notes, date |
