# ELEC 3 - Node.js Programming

**Name:** Shawn Isla M. Dela Cruz  
**Section:** IV-BSIT-A  
**Course:** ELEC 3 - Node.js Programming

## Project Overview

This repository contains my Node.js programming activities for Set 1 and Set 2.

## Set 1

### N1 - Setup and NPM
Node.js project setup, npm configuration, and package management.

**Run:**
```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshot:**

![N1 Output](set1/n1-setup/screenshots/n1-output..png)

### N2 - Modular Calculator
A menu-driven calculator using separate modules for mathematical operations and result formatting.

**Run:**
```bash
cd set1/n2-calculator
node index.js
```

**Screenshots:**

![N2 Addition](set1/n2-calculator/screenshots/n2-add..png)

![N2 Subtraction](set1/n2-calculator/screenshots/n2-sub..png)

![N2 Multiplication](set1/n2-calculator/screenshots/n2-mul..png)

![N2 Division](set1/n2-calculator/screenshots/n2-div..png)

### N3 - File Manager
A menu-driven file manager that can create, read, update, delete, and list files.

**Run:**
```bash
cd set1/n3-file-manager
node index.js
```

**Screenshots:**

![N3 Create and Read](set1/n3-file-manager/screenshots/n3-createread..png)

![N3 List](set1/n3-file-manager/screenshots/n3-list..png)

![N3 Update and Delete](set1/n3-file-manager/screenshots/n3-updatedelete..png)

## Set 2

### N4 - Basic HTTP Server
A basic HTTP server with home, about, contact, and 404 routes.

**Run:**
```bash
cd set2/n4-server
node server.js
```

Open: `http://localhost:8000`

**Screenshots:**

![N4 Home](set2/n4-server/screenshots/n4-home..png)

![N4 About](set2/n4-server/screenshots/n4-about..png)

![N4 Contact](set2/n4-server/screenshots/n4-contact..png)

![N4 404](set2/n4-server/screenshots/n4-404..png)

### N5 - Students REST API
A REST-style API for managing student records using GET, POST, PUT, and DELETE.

**Run:**
```bash
cd set2/n5-api
node server.js
```

Base URL: `http://localhost:8000`

**Screenshots:**

![N5 GET](set2/n5-api/screenshots/n5-get..png)

![N5 PUT](set2/n5-api/screenshots/n5-put..png)

![N5 DELETE](set2/n5-api/screenshots/n5-delete..png)

### N6 - Students API with Middleware
A students REST API with custom logger and JSON response middleware.

**Run:**
```bash
cd set2/n6-middleware
node server.js
```

Base URL: `http://localhost:8002`

**Endpoints:**
- GET `/api/students`
- GET `/api/students/:id`
- POST `/api/students`
- PUT `/api/students/:id`
- DELETE `/api/students/:id`

**Screenshots:**

![N6 GET, POST and PUT](set2/n6-middleware/screenshots/n6-getpostput..png)

![N6 DELETE](set2/n6-middleware/screenshots/n6-delete..png)

## Repository Structure

```text
ELEC3-Nodejs-Delacruz/
├── .gitignore
├── README.md
├── set1/
│   ├── n1-setup/
│   ├── n2-calculator/
│   └── n3-file-manager/
└── set2/
    ├── n4-server/
    ├── n5-api/
    └── n6-middleware/
```

## Notes

- Each activity is stored in its own folder.
- The root `.gitignore` excludes `node_modules/`.
- Screenshots are included in their corresponding activity folders.
