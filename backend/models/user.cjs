const mongoose= require('mongoose');

const userSchema = mongoose.Schema({
    firstName: String,
    lastName: String,
    role: String,
    email: { type: String, unique: true, lowercase: true },
    phone: Number,
    address: String,
    password: String,
    field: String,
    cv:String,
    childPhone: String,
    profilePicture: String 
})

const user= mongoose.model("User", userSchema);

module.exports= user;