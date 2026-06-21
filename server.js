const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
];

// GET API
app.get("/api/users", (req, res) => {
    res.json(users);
});

// POST API
app.post("/api/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age,
        city: req.body.city
    };

    users.push(newUser);

    res.status(201).json({
        message: "User Added Successfully",
        user: newUser
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});