
const readline = require("readline");
const os = require("os");
const operations = require("./operations");
const formatResult = require("./formatter");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log("\n===== NODE.JS CALCULATOR =====");
    console.log("1. Addition");
    console.log("2. Subtraction");
    console.log("3. Multiplication");
    console.log("4. Division");
    console.log("5. Average");
    console.log("6. Exit");

    rl.question("\nChoose an operation (1-6): ", (choice) => {
        const operationMap = {
            "1": "add",
            "2": "subtract",
            "3": "multiply",
            "4": "divide",
            "5": "average"
        };

        if (choice.trim() === "6") {
            console.log("Thank you for using the calculator!");
            rl.close();
            return;
        }

        const operation = operationMap[choice.trim()];

        if (!operation) {
            console.log("Error: Invalid choice. Please select 1-6.");
            showMenu();
            return;
        }

        rl.question("Enter first number: ", (first) => {
            rl.question("Enter second number: ", (second) => {
                const a = Number(first);
                const b = Number(second);

                if (first.trim() === "" || second.trim() === "" ||
                    !Number.isFinite(a) || !Number.isFinite(b)) {
                    console.log("Error: Please enter valid numbers.");
                } else {
                    try {
                        const result = operations[operation](a, b);
                        console.log("\n" + formatResult(operation, a, b, result));
                        console.log(`Running on ${os.platform()} (${os.arch()})`);
                    } catch (error) {
                        console.log("Error: " + error.message);
                    }
                }

                showMenu();
            });
        });
    });
}

showMenu();
