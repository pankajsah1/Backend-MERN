// const http = require("http");
const express = require("express");
const port = 8000;

const app = express();

app.get('/', (req, res)=>{
    return res.send("Hello form Home Page");
})

app.get('/about', (req, res)=>{
    return res.send("Hello form about Page " + "hey " + req.query.name + " your age: " + req.query.age) ;
})

app.listen(port, ()=> console.log("Server Started"))
// const myServer = http.createServer(app)
// myServer.listen(8000, ()=> console.log("Server started"))\

// const express = require('express')

// const app = express();
// const port = 8000

// app.get('/', (req, res) => {
//     return res.send("This is HomePage")
// })

// app.get('/about', (req, res) => {
//     return res.send("This is About Page")
// })

// app.listen(port, () => console.log("Server Started"))

