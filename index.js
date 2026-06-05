const express = require('express');
const connectMongoDb = require('./connection');
const cookieParser = require("cookie-parser");
const { restrictToLoggedInUser, checkAuth } = require("./middlewares/auth")
const app = express(); 
require("dotenv").config();
const cors = require("cors");

const ejs = require('ejs');
const path = require('path');

const dbUrl = process.env.DB_URL; // Replace with your MongoDB connection string
const PORT = 8000;

app.use(
cors({
origin:"http://localhost:5173",
credentials:true
})
);


const staticRouter = require('./routes/staticRouter');
const urlRoutes = require('./routes/url');
const userRoutes = require('./routes/user');



connectMongoDb(dbUrl);

app.use(express.json());
app.use(express.urlencoded({ extended: false })); // to parse form data 
app.use(cookieParser());

app.set('view engine', 'ejs')
app.set('views',path.resolve("./views"))

// app.use(restrictToLoggedInUser)

app.use('/',checkAuth,staticRouter);
app.use("/user", userRoutes);
app.use('/url',restrictToLoggedInUser, urlRoutes);





app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
})


