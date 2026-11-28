# N5 - Students REST API

Run with `node server.js` or `npm start`. The server uses port 8000.

Base URL: `http://localhost:8000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Returns all students |
| GET | `/api/students/:id` | Returns one student by ID |
| POST | `/api/students` | Adds a student; JSON body needs `name` and `course` |
| PUT | `/api/students/:id` | Updates a student; JSON body needs `name` and `course` |
| DELETE | `/api/students/:id` | Deletes a student |

Sample POST/PUT JSON:
```json
{
  "name": "Ana Cruz",
  "course": "BSIT"
}
```

The API starts with three sample students. Data is stored in memory and resets when the server restarts.
