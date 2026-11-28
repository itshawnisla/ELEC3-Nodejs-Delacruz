
const http = require("http");

const PORT = 8002;

// Sample student data
let students = [
    { id: 1, name: "Juan Dela Cruz", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSCS" },
    { id: 3, name: "Pedro Reyes", course: "BSIT" }
];

// Middleware 1: Logger
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// Middleware 2: JSON Content-Type
function jsonHeaderMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    next();
}

// Send JSON response
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data));
}

// Read JSON request body
function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(new Error("Invalid JSON body."));
            }
        });

        req.on("error", reject);
    });
}

// API route handlers
async function handleApi(req, res) {
    const pathname = new URL(req.url, `http://localhost:${PORT}`).pathname;
    const parts = pathname.split("/").filter(Boolean);

    if (parts[0] !== "api" || parts[1] !== "students") {
        return sendJSON(res, 404, {
            message: "Endpoint not found."
        });
    }

    const idText = parts[2];
    const id = idText === undefined ? null : Number(idText);

    // GET all students
    if (req.method === "GET" && idText === undefined) {
        return sendJSON(res, 200, students);
    }

    if (parts.length !== 3 && idText !== undefined) {
        return sendJSON(res, 404, {
            message: "Endpoint not found."
        });
    }

    if (idText !== undefined && (!Number.isInteger(id) || id <= 0)) {
        return sendJSON(res, 400, {
            message: "ID must be a positive integer."
        });
    }

    // GET student by ID
    if (req.method === "GET" && idText !== undefined) {
        const student = students.find(item => item.id === id);

        if (!student) {
            return sendJSON(res, 404, {
                message: "Student not found."
            });
        }

        return sendJSON(res, 200, student);
    }

    // POST new student
    if (req.method === "POST" && idText === undefined) {
        try {
            const data = await readRequestBody(req);

            if (
                typeof data.name !== "string" ||
                !data.name.trim() ||
                typeof data.course !== "string" ||
                !data.course.trim()
            ) {
                return sendJSON(res, 400, {
                    message: "Please provide name and course."
                });
            }

            const newStudent = {
                id: students.length
                    ? Math.max(...students.map(student => student.id)) + 1
                    : 1,
                name: data.name.trim(),
                course: data.course.trim()
            };

            students.push(newStudent);

            return sendJSON(res, 201, newStudent);
        } catch (error) {
            return sendJSON(res, 400, {
                message: error.message
            });
        }
    }

    // PUT update student
    if (req.method === "PUT" && idText !== undefined) {
        try {
            const data = await readRequestBody(req);
            const index = students.findIndex(item => item.id === id);

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found."
                });
            }

            if (
                typeof data.name !== "string" ||
                !data.name.trim() ||
                typeof data.course !== "string" ||
                !data.course.trim()
            ) {
                return sendJSON(res, 400, {
                    message: "Please provide name and course."
                });
            }

            students[index] = {
                id,
                name: data.name.trim(),
                course: data.course.trim()
            };

            return sendJSON(res, 200, students[index]);
        } catch (error) {
            return sendJSON(res, 400, {
                message: error.message
            });
        }
    }

    // DELETE student
    if (req.method === "DELETE" && idText !== undefined) {
        const index = students.findIndex(item => item.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: "Student not found."
            });
        }

        const deletedStudent = students.splice(index, 1)[0];

        return sendJSON(res, 200, {
            message: "Student deleted successfully.",
            student: deletedStudent
        });
    }

    return sendJSON(res, 405, {
        message: "Method not allowed for this endpoint."
    });
}

// Middleware chain
const middlewares = [
    loggerMiddleware,
    jsonHeaderMiddleware
];

function runMiddlewares(req, res, index) {
    if (index < middlewares.length) {
        middlewares[index](req, res, () => {
            runMiddlewares(req, res, index + 1);
        });
    } else {
        handleApi(req, res);
    }
}

// Create HTTP server
const server = http.createServer((req, res) => {
    runMiddlewares(req, res, 0);
});

// Start server
server.listen(PORT, () => {
    console.log(`Students API running at http://localhost:${PORT}`);
});
