// Import the File System module
const fs = require("fs");

// Create welcome.txt and write Hello Node
fs.writeFileSync("welcome.txt", "Hello Node");

// Read the contents of welcome.txt
fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading file:", err);
        return;
    }

    console.log("File Content:", data);
});