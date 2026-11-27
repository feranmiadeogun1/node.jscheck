// Import required packages
require("dotenv").config();
const nodemailer = require("nodemailer");

// Configure email transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Email information
const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: "My First Node.js Email",
    text: "Hello! I successfully sent my first email using Node.js."
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log("Error sending email:", error.message);
    } else {
        console.log("Email sent successfully!");
        console.log(info.response);
    }
});