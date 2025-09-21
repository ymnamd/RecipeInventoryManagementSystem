const express = require("express");
const path = require("path");
const connectDB = require("./db/connection");
const userRoutes = require('./routes/userRoutes');
const recipeRoutes = require('./routes/recipeRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');

const VIEWS_PATH = path.join(__dirname, "/views/");
const PORT_NUMBER = 3000;

// connect to MongoDB
connectDB().then(() => {
    console.log('Connected to MongoDB');
}).catch(err => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
});

const app = express();  // create express app

// ejs setup
app.set('views', VIEWS_PATH);
app.set('view engine', 'ejs');

// middleware for parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// serve static files
app.use(express.static(path.join(__dirname, 'public')));

// routes
app.use('/', userRoutes);
app.use('/', recipeRoutes);
app.use('/', inventoryRoutes);

app.listen(PORT_NUMBER, function () {
    console.log(`Server running on port ${PORT_NUMBER}`);
});