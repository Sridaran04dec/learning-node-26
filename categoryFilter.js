// express import pandrom 
const express = require("express");

// import panna express ah oru variable la store pandrom
const app = express();

// express variable use panni oru get api ku req & res create pandrom
app.get("/product", (req, res) => {

    // oru array of Object la values store pandrom filter pandrathuku 
    const products = [
        { id: 1, name: "iPhone 15", category: "Mobile" },
        { id: 2, name: "Samsung S24", category: "Mobile" },
        { id: 3, name: "Dell Inspiron", category: "Laptop" },
        { id: 4, name: "HP Pavilion", category: "Laptop" },
        { id: 5, name: "Boat Headset", category: "Accessories" },
        { id: 6, name: "Sony WH-1000XM5", category: "Accessories" },
        { id: 7, name: "MacBook Air M3", category: "Laptop" },
        { id: 8, name: "Google Pixel 8", category: "Mobile" },
        { id: 9, name: "iPad Air", category: "Tablets" },
        { id: 10, name: "Apple Watch Series 9", category: "Wearables" }
    ];

    // filter pannapora value variable la define pandrom
    const category = req.query.category;

    // more then categories filter pandrathuku
    const categories = category.split(",");

    // enna values filter panna porom nu filter la pass pandrom
    const searchCategoryFilter = products.filter((product) =>
        categories.some(
            (cat) => product.category.toLowerCase() === cat.toLowerCase()
        )
    );

    // return panna pora values ah json la pass pandrom
    res.json(searchCategoryFilter);
})

app.listen(3000, () => {
    console.log("Category filter successfully")
})