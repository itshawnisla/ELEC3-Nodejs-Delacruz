
const http = require("http");

const PORT = 8000;

let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSCS" },
    { id: 3, name: "Pedro Reyes", course: "BSIT" }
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

    if (req.method === "GET" && pathname === "/api/students") {
        return sendJSON(res, 200, students);
    }

    if (req.method === "POST" && pathname === "/api/students") {
        try {
            const data = await getRequestBody(req);

            if (!data.name || !data.course) {
                return sendJSON(res, 400, {
                    message: "Please provide name and course"
                });
            }

            const nextId = students.length
                ? Math.max(...students.map(student => student.id)) + 1
                : 1;

            const newStudent = {
                id: nextId,
                name: data.name,
                course: data.course
            };

            students.push(newStudent);
            return sendJSON(res, 201, newStudent);
        } catch {
            return sendJSON(res, 400, {
                message: "Invalid JSON body"
            });
        }
    }

    if (parts.length === 3 && parts[0] === "api" && parts[1] === "students") {
        const id = Number(parts[2]);
        const index = students.findIndex(student => student.id === id);

        if (req.method === "GET") {
            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            return sendJSON(res, 200, students[index]);
        }

        if (req.method === "PUT") {
            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            try {
                const data = await getRequestBody(req);

                if (!data.name || !data.course) {
                    return sendJSON(res, 400, {
                        message: "Please provide name and course"
                    });
                }

                students[index] = {
                    id,
                    name: data.name,
                    course: data.course
                };

                return sendJSON(res, 200, students[index]);
            } catch {
                return sendJSON(res, 400, {
                    message: "Invalid JSON body"
                });
            }
        }

        if (req.method === "DELETE") {
            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            const deleted = students.splice(index, 1)[0];

            return sendJSON(res, 200, {
                message: "Student deleted successfully",
                student: deleted
            });
        }
    }

    return sendJSON(res, 404, {
        message: "Route not found"
    });
});

server.listen(PORT, () => {
    console.log(`Students API is running at http://localhost:${PORT}`);
});
