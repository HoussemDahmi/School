const express= require('express');
const bcrypt= require('bcrypt');
const multer= require('multer');
const User= require('../models/user.cjs');


const router= express.Router();
const upload= multer({dest: 'uploads/'})

// post users from signup page :role
    router.post("/signup/:role", upload.fields([{name: "cv", maxCount:1}, {name:"profilePicture", maxCount: 1}]),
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

// post users login page
router.post("/login", (req, res) => {
    console.log("login req received.")    
    let user= req.body;
    console.log("user= ", user);

    res.json({ message: "login test ok" });
})

module.exports= router;