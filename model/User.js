const mongoose = require("mongoose");

//adding attributes for dabatase and this one is OOP wow
const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    profileImage: String,
});

module.exports = mongoose.model("User", userSchema);