
const http = require("http");

const PORT = 8001;

let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT", year: 1 },
    { id: 2, name: "Maria Santos", course: "BSCS", year: 2 },
    { id: 3, name: "Pedro Reyes", course: "BSIT", year: 3 }
];

function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(data));
}

function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on("error", reject);
    });
}

const server = http.createServer(async (req, res) => {
    const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;
    const parts = pathname.split("/").filter(Boolean);

    // GET all students
    if (req.method === "GET" && pathname === "/api/students") {
        return sendJSON(res, 200, students);
    }

    if (parts.length === 3 && parts[0] === "api" && parts[1] === "students") {
        const id = Number(parts[2]);
        const index = students.findIndex(student => student.id === id);

        // GET student by ID
        if (req.method === "GET") {
            if (index === -1) {
                return sendJSON(res, 404, { message: "Student not found" });
            }
            return sendJSON(res, 200, students[index]);
        }

        // UPDATE student
        if (req.method === "PUT") {
            if (index === -1) {
                return sendJSON(res, 404, { message: "Student not found" });
            }

            try {
                const data = await getRequestBody(req);
                students[index] = { ...students[index], ...data, id };
                return sendJSON(res, 200, students[index]);
            } catch {
                return sendJSON(res, 400, { message: "Invalid JSON body" });
            }
        }

        // DELETE student
        if (req.method === "DELETE") {
            if (index === -1) {
                return sendJSON(res, 404, { message: "Student not found" });
            }

            const deleted = students.splice(index, 1)[0];
            return sendJSON(res, 200, {
                message: "Student deleted successfully",
                student: deleted
            });
        }
    }

    // ADD new student
    if (req.method === "POST" && pathname === "/api/students") {
        try {
            const data = await getRequestBody(req);

            if (!data.name || !data.course || !data.year) {
                return sendJSON(res, 400, {
                    message: "Please provide name, course, and year"
                });
            }

            const nextId = students.length
                ? Math.max(...students.map(s => s.id)) + 1
                : 1;

            const student = {
                id: nextId,
                name: data.name,
                course: data.course,
                year: data.year
            };

            students.push(student);
            return sendJSON(res, 201, student);
        } catch {
            return sendJSON(res, 400, { message: "Invalid JSON body" });
        }
    }

    return sendJSON(res, 404, { message: "Route not found" });
});

server.listen(PORT, () => {
    console.log(`Students API is running at http://localhost:${PORT}`);
});
