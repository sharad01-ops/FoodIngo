// db.js
const mongoose = require('mongoose');

// MongoDB connection URI
const mongoURI = 'mongodb+srv://sharadjha01:sj272004@cluster0.msybn.mongodb.net/FoodIngo?retryWrites=true&w=majority&appName=Cluster0';

const mongoDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB");

        const fetched_data = await mongoose.connection.db.collection("food_items").find({}).toArray();
        const foodCategory = await mongoose.connection.db.collection("food_Category").find({}).toArray();

        return { foodItems: fetched_data, foodCategories: foodCategory };
    } catch (err) {
        console.error("Error connecting to MongoDB:", err);
        throw err; // Rethrow the error to handle it in the calling function
    }
};

// Export the mongoDB function
module.exports = { mongoDB };