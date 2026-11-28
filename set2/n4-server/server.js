
const http = require("http");

const PORT = 8000;

const studentName = "Shawn Isla M. Dela Cruz";
const studentSection = "IV - BSIT - A";

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/") {
        res.statusCode = 200;
        res.end(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Home Page</title>
            </head>
            <body>
                <h1>Home Page</h1>
                <p>Name: ${studentName}</p>
                <p>Section: ${studentSection}</p>
            </body>
            </html>
        `);

    } else if (req.url === "/about") {
        res.statusCode = 200;
        res.end(`
            <h1>About Me</h1>
            <p>Hello! I am ${studentName}, a student from ${studentSection}.
            I am learning Node.js and web server development.</p>
        `);

    } else if (req.url === "/contact") {
        res.statusCode = 200;
        res.end(`
            <h1>Contact Page</h1>
            <p>You can contact me through my school
            or class communication channels.</p>
        `);

    } else {
        res.statusCode = 404;
        res.end("<h1>404 - Page not found</h1>");
    }

});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
