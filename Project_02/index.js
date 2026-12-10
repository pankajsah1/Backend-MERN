const express = require("express");
// const users = require('./MOCK_DATA.json');

const {connectMongoDb} = require('./connections')
const {logReqRes} = require('./middlewares/middleware1')

const userRouter = require('./routes/user')

const PORT = 8000;
const app = express();
// Connection

connectMongoDb('mongodb://127.0.0.1:27017/youtube-app-2')
.then(() => {console.log("MongoDB Connected")})
.catch((err) => console.log("Mongo Error", err))


// Middleware - Pluggin
app.use(express.urlencoded({extended: false}));

app.use(logReqRes('log.txt'))

// app.use(checkMiddleware)

app.use('/api/users', userRouter)
 
app.listen(PORT, ()=> {
    console.log(`Server is listening at ${PORT}`);
})