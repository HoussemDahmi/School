const mongoose= require('mongoose');

const userSchema = mongoose.Schema({
    firstName: String,
    lastName: String,
    role: String,
    email: { type: String, unique: true, lowercase: true },
    phone: String,
    address: String,
    password: String,
    status: { type: String, enum: ["pending", "active", "rejected"], default: "pending" },
    field: String,
    cv:String,
    childPhone: String,
    profilePicture: String 
})

const user= mongoose.model("User", userSchema);

module.exports= user;