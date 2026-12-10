const mongoose = require("mongoose");

// Creating mongoose schema
const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        require: true,
    },
    last_name: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
        require: true,
    },
    gender:{
        type: String
    },
    job_title:{
        type: String
    }
},{timestamps: true})

//Modeling
const User = mongoose.model('user', userSchema);

module.exports = User;