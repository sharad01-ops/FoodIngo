const express = require('express');
const app = express();
const port = 5000;
const { mongoDB} = require("./db");
mongoDB();

// Use CORS middleware
const cors = require('cors');
app.use(cors({
    origin: "http://localhost:5173", // Adjust this to your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept"]
}));



app.use(express.json());
app.use('/api', require("./Routes/createuser"));
app.use('/api', require("./Routes/displayuser"));

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});