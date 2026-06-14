// express import pandrom 
const express = require("express");

// import panna express ah oru variable la store pandrom
const app = express();

// express variable use panni oru get api ku req & res create pandrom
app.get("/filter", (req, res) => {

    // oru array of Object la values store pandrom filter pandrathuku 
    const userFilter = [
        {
            "id": 1,
            "name": "Arun Kumar",
            "email": "arun.kumar@email.com",
            "role": "Admin",
            "status": "Active"
        },
        {
            "id": 2,
            "name": "Priya Sharma",
            "email": "priya.s@email.com",
            "role": "Editor",
            "status": "Active"
        },
        {
            "id": 3,
            "name": "Vijay Ram",
            "email": "vijay.ram@email.com",
            "role": "User",
            "status": "Inactive"
        },
        {
            "id": 4,
            "name": "Divya Prakash",
            "email": "divya.p@email.com",
            "role": "User",
            "status": "Active"
        },
        {
            "id": 5,
            "name": "Santhosh Mani",
            "email": "santhosh.m@email.com",
            "role": "Moderator",
            "status": "Active"
        }
    ]

    // filter pannapora value variable la define pandrom
    const search = req.query.search;

    // enna values filter panna porom nu filter la pass pandrom
    const searchFilter = userFilter.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.role.toLowerCase().includes(search.toLowerCase()) ||
        user.status.toLowerCase().includes(search.toLowerCase())
    );

    // return panna pora values ah json la pass pandrom
    res.json(searchFilter);
})

app.listen(3000, () => {
    console.log("filter successfully")
})