# N6 - Students API with Middleware

This is the N5 students API extended with two custom middleware functions.

Run:
```bash
node server.js
```
Base URL: `http://localhost:8002`

Test each endpoint in Postman or Thunder Client:

1. GET `http://localhost:8002/api/students`
2. GET `http://localhost:8002/api/students/1`
3. POST `http://localhost:8002/api/students`
   Body -> JSON: `{"name":"Ana Cruz","course":"BSIT"}`
4. PUT `http://localhost:8002/api/students/1`
   Body -> JSON: `{"name":"Juan Updated","course":"BSIT"}`
5. DELETE `http://localhost:8002/api/students/3`

Take a screenshot of a successful request/response for each endpoint and the terminal showing logger output. Data resets when the server restarts.

