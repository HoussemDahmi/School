// import express
const express= require('express');
// cors module - security
const cors= require('cors');
// cors module - security
//const multer= require('multer');
// mongoose module
const mongoose= require('mongoose');
// mongoDb server
mongoose.connect('mongodb://localhost:27017/schoolDb');
// bcrypt - hash pwd
//const bcrypt= require('bcrypt');

const app= express();

// app config
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// models
//const User= require('./models/user.cjs');

// 
//const upload = multer({ dest: 'uploads/' });

// uploads folder
app.use('/uploads', express.static('uploads'));

// routes - Business logic
app.use("/users", require("./routes/users.cjs"));


// make app importable to other apps
module.exports= app