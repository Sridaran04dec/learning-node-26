const express = require("express");

// Express application create pannrom
const app = express();

// GET API create pannrom
app.get("/users", (req, res) => {

    const users = [
        {
            id: 1,
            name: "Sridar",
            age: "24"
        },
        {
            id: 2,
            name: "Daran",
            age: "24"
        }
    ];

    res.json(users);
});

// Server start pannrom
app.listen(3000, () => {
    console.log("Server.js is running on port 3000");
});