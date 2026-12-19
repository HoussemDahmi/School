// import express
const express= require('express');
// cors module - security
const cors= require('cors');
// cors module - security
const multer= require('multer');

const app= express();

// app config
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// 
const upload = multer({ dest: 'uploads/' });


//Business logic
app.post("/signup/:role", upload.fields([{name: "cv", maxCount:1}, {name:"profilePicture", maxCount: 1}]),
(req, res) => {
    console.log("role:", req.params.role);
    console.log("text fields:", req.body);
    console.log("files:", req.files);


    res.json({message: "signup received"});
});
// make app importable to other apps
module.exports= app