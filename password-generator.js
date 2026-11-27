// Import generate-password package
const generator = require("generate-password");

// Create a function to generate passwords
function generateRandomPassword() {
    const password = generator.generate({
        length: 12,
        numbers: true,
        symbols: true,
        uppercase: true,
        lowercase: true
    });

    console.log("Your Random Password:", password);
}

// Call the function
generateRandomPassword();