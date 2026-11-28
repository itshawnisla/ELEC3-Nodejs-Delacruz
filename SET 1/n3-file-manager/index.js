
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const filesDir = path.join(__dirname, "files");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => {
        rl.question(question, resolve);
    });
}

function ensureFilesFolder() {
    if (!fs.existsSync(filesDir)) {
        fs.mkdirSync(filesDir, { recursive: true });
    }
}

function getFilePath(fileName) {
    if (!fileName || path.basename(fileName) !== fileName) {
        throw new Error("Please enter a valid file name only.");
    }

    return path.join(filesDir, fileName);
}

function createFile(fileName, content) {
    const filePath = getFilePath(fileName);

    if (fs.existsSync(filePath)) {
        console.log("File already exists. Use Update instead.");
        return;
    }

    fs.writeFileSync(filePath, content, "utf8");
    console.log("File created successfully!");
}

function readFile(fileName) {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
        console.log("File not found.");
        return;
    }

    console.log("\nFile Content:");
    console.log(fs.readFileSync(filePath, "utf8"));
}

function updateFile(fileName, content) {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
        console.log("File not found.");
        return;
    }

    fs.appendFileSync(filePath, content, "utf8");
    console.log("File updated successfully!");
}

function deleteFile(fileName) {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
        console.log("File not found.");
        return;
    }

    fs.unlinkSync(filePath);
    console.log("File deleted successfully!");
}

function listFiles() {
    const entries = fs.readdirSync(filesDir, { withFileTypes: true })
        .filter(entry => entry.isFile());

    if (entries.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("\n===== FILE LIST =====");

    entries.forEach(entry => {
        const fullPath = path.join(filesDir, entry.name);

        console.log("\n------------------------------");
        console.log("File name:", path.basename(fullPath));
        console.log("Extension:", path.extname(fullPath) || "(no extension)");
        console.log("Full path:", fullPath);
        console.log("Contents:", fs.readFileSync(fullPath, "utf8"));
    });
}

async function showMenu() {
    ensureFilesFolder();

    while (true) {
        console.log("\n===== NODE.JS FILE MANAGER =====");
        console.log("1. Create File");
        console.log("2. Read File");
        console.log("3. Update File");
        console.log("4. Delete File");
        console.log("5. List Files");
        console.log("6. Exit");

        const choice = (await ask("\nChoose an operation (1-6): ")).trim();

        try {
            if (choice === "1") {
                const name = await ask("Enter file name: ");
                const content = await ask("Enter file content: ");
                createFile(name.trim(), content);
            } else if (choice === "2") {
                const name = await ask("Enter file name: ");
                readFile(name.trim());
            } else if (choice === "3") {
                const name = await ask("Enter file name: ");
                const content = await ask("Enter content to append: ");
                updateFile(name.trim(), content);
            } else if (choice === "4") {
                const name = await ask("Enter file name: ");
                deleteFile(name.trim());
            } else if (choice === "5") {
                listFiles();
            } else if (choice === "6") {
                console.log("Thank you for using the File Manager!");
                break;
            } else {
                console.log("Invalid choice. Please select 1 to 6.");
            }
        } catch (error) {
            console.log("Error:", error.message);
        }
    }

    rl.close();
}

showMenu();
