const express = require("express");
const fs = require('fs');
const users = require('./MOCK_DATA.json');
const { log } = require("console");
const mongoose = require("mongoose");
const { type } = require("os");

const PORT = 8000;
const app = express();
// Connection

mongoose.connect('mongodb://127.0.0.1:27017/youtube-app-2')
.then(() => {console.log("MongoDB Connected")})
.catch((err) => console.log("Mongo Error", err))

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

// Middleware - Pluggin
app.use(express.urlencoded({extended: false}));

app.use((req, res, next) => {
    console.log("This is middleware1");
    req.myUserName = "Pankaj Sah";
    // return res.json({message: "Middleware success!"})
    fs.appendFile('./log.txt', `\n ${Date.now()}: ${req.method}: ${req.path} `, (err, data) => {
        next();
    })
    // next();
})

app.use((req, res, next) => {
    console.log("This is middleware2", req.myUserName);
    // return res.send("Hello!")
    next();
})

// ROUTES
app.get('/users', async(req, res) => {
    const allDbUsers = await User.find({});
    const html = `
    <ul>
      ${allDbUsers.map((user) => `<li>${user.first_name} - ${user.email}</li>`).join("")}
    </ul>
    `
    return res.send(html);
})

// REST API
app.get('/api/users', async(req, res) => {
    const allDbUsers = await User.find({});
    res.setHeader("X-myName", "Pankaj Sah")      // Custom Header -> Always add x to the custom header
    // console.log(req.headers)
    return res.json(allDbUsers);
})

app.route('/api/users/:id').get( async(req, res) => {
    const user = await User.findById(req.params.id)
    // const id = Number(req.params.id);
    // const user = users.find((user) => user.id === id);
    if(!user){
        return res.status(404).json({error: "USER NOT FOUND"})
    }
    return res.json(user);
})
.patch(async(req, res) => {
    //Edit with user id:   
    await User.findByIdAndUpdate(req.params.id, {last_name: "Changed"})     
    return res.json({status: "success"})
})
.delete(async(req, res) => {
    //Delete with user id:
    await User.findByIdAndDelete(req.params.id)
    return res.json({status: "success"})
})

app.post('/api/users', async(req, res) => {
    //TODO: Create new user
    const body = req.body;
    // console.log("Body", body);
    if(!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title){
        return res.status(400).json({message: "All fiels are required!"})
    }
    // users.push({...body, id: users.length + 1});
    // fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data) => {
    //     return res.status(202).json({
    //         status: "Success", 
    //         id: users.length
    //     })  
    // })


    const result = await User.create({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        job_title: body.job_title, 
    })
    console.log("result:", result);
    return res.status(201).json({msg: "success"})
})

app.listen(PORT, ()=> {
    console.log(`Server is listening at ${PORT}`);
})