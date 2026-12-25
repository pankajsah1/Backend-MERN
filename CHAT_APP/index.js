const { Socket } = require('dgram');
const express = require('express');
const http = require('http');
const path = require('path')
const {Server} = require('socket.io')

const app = express();
const PORT = 9000;

const server = http.createServer(app);
const io = new Server(server);

// io.on("connection", (socket) => {
//     // console.log("A new user has connected", socket.id);
//     socket.on('user-message', (message) => {
//         console.log("A new user message: ", message)
//     })
// })

io.on("connection", (socket) => {
    console.log("A new user has connected:", socket.id);

    socket.on('user-message', (message) => {
        // console.log("A new user message:", message);
        io.emit("message", message);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

app.use(express.static(path.resolve("./public")));

app.get('/', (req, res) => {
    return res.sendFile("/public/index.html")
})

server.listen(PORT, () => {
    console.log(`Server is listning at ${PORT}`)
})