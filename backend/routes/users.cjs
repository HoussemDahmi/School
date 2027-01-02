const express= require('express');
const bcrypt= require('bcrypt');
const multer= require('multer');
const User= require('../models/user.cjs');
const path= require('path');

const router= express.Router();

const storage= multer.diskStorage({
    destination: 'uploads/',
    filename: (req,file, cb) => {
    cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
    },
})

const upload = multer({ storage: storage });

// post users from signup page :role
    router.post("/signup/:role", upload.fields([{name: "cv", maxCount:1}, {name:"profilePicture", maxCount: 1}]),
    (req, res) => {
        const role= req.params.role;
        if (!["student", "parent", "teacher"].includes(role))
        {
            return res.status(400).json({ message: "Invalid role" });
        }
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
                status: role === "teacher" ? "pending" : "active",
                field: req.body.field,
                cv: req?.files?.cv?.[0]?.filename,
                childPhone:req.body.childPhone,
                profilePicture:req.files?.profilePicture?.[0]?.filename, 
            })
            return user.save();
        })
        .then((savedUser) => {
            res.json({message: "signup received", id: savedUser._id, role: savedUser.role, status: savedUser.status});
        }).catch((err) => {
            console.log("err= ", err);
            res.status(500).json({ message: "Signup failed" });        })
    });

// post users login page
router.post("/login", (req, res) => {
    //    console.log("login req received.")    
    //     let user= req.body;
    //     console.log("user= ", user);
    
    //    res.json({ message: "login test ok" });

    const identifier= (req.body.identifier || "").trim();
    const pass= req.body.password;
    const query= identifier.includes("@") ? {email : identifier.toLowerCase()} : {phone: identifier};

    let foundUser;

    User.findOne(query).then((user) =>{
        if (!user) return false;
        foundUser= user;
        return bcrypt.compare(pass, user.password);
        })
        .then((verifiedPass) =>{
            if (!verifiedPass){
                return res.status(401).json({ message: "Wrong email/phone or password" });
            }
            if (foundUser.status === "pending"){
                return res.status(403).json({ message: "Your account is waiting for approval" });
            }
            if (foundUser.status === "rejected"){
                return res.status(403).json({ message: "Your account was not approved" });
            }

            res.json({ message: "Login successful", id: foundUser._id, role: foundUser.role });
    })
    .catch((err) => {
        console.log(err);
        res.status(500).json({ message: "Login failed!" });
    });

})

module.exports= router;