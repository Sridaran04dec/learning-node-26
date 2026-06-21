const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/users", (req, res) => {
    const users = [
        {
            id: 1,
            name: "Sridar",
            age: 24,
            city: "Salem"
        },
        {
            id: 2,
            name: "Daran",
            age: 25,
            city: "Chennai"
        },
        {
            id: 3,
            name: "Kumar",
            age: 23,
            city: "Coimbatore"
        }
    ];

    res.json(users);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});