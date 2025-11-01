// displayuser.js
const express = require('express');
const router = express.Router();
const { mongoDB } = require('../db'); // Adjust the path as necessary

router.post("/foodData", async (req, res) => {
    try {
        const { foodItems, foodCategories } = await mongoDB(); // Fetch data from the database
        res.json({ foodItems, foodCategories }); // Send the data back as JSON
    } catch (error) {
        console.error("Error fetching food data:", error.message);
        res.status(500).send("Server error");
    }
});

module.exports = router;