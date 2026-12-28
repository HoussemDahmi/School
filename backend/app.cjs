// import express
const express= require('express');
// cors module - security
const cors= require('cors');
// cors module - security
const multer= require('multer');
// mongoose module
const mongoose= require('mongoose');
// mongoDb server
mongoose.connect('mongodb://localhost:27017/schoolDb');
// bcrypt - hash pwd
const bcrypt= require('bcrypt');

const app= express();

// app config
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// models
const User= require('./models/user.cjs');

// 
const upload = multer({ dest: 'uploads/' });


//Business logic
app.post("/signup/:role", upload.fields([{name: "cv", maxCount:1}, {name:"profilePicture", maxCount: 1}]),
(req, res) => {
    const role= req.params.role;
    
    // console.log("role:", req.params.role);
    // console.log("text fields:", req.body);
    // console.log("files:", req.files);

    bcrypt.hash(req.body.password, 10).then((hashedPassword) =>{
        const user = new User({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            phone: req.body.phone,
            role: role,
            address: req.body.address,
            password: hashedPassword,
            field: req.body.field,
            cv: req?.files?.cv?.[0]?.path,
            childPhone:req.body.childPhone,
            profilePicture:req.files?.profilePicture?.[0]?.path, 
        })
        return user.save();
    })
    .then((savedUser) => {
        res.json({message: "signup received",
        id: savedUser._id,
        role: savedUser.role,});
    }).catch((err) => {
        console.log("err= ", err);
        res.status(500).json({ message: "Signup failed" });

        
    })
});
// make app importable to other apps
module.exports= app