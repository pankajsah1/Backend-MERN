const express = require('express')
const {connectToMongoDb} = require('./connections')
const URL = require('./models/url')
const path = require('path')
const cookieParser = require('cookie-parser')
// const {restrictToLoggedInUserOnly, checkAuth} = require('./middlewares/auth')
const {checkForAuthentication, restrictTo} = require('./middlewares/auth')

const urlRoute = require('./routes/url')
const staticRoute = require('./routes/staticRouter')
const userRoute = require('./routes/user')

const app = express();
const PORT = 8000

connectToMongoDb('mongodb://localhost:27017/short-url')
.then(()=> console.log('mongoDB connected'))
.catch((err) => console.log('mongo error', err))

app.set("view engine", 'ejs')
app.set('views', path.resolve("./views"))

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(cookieParser());
app.use(checkForAuthentication);

// app.get('/test', async(req, res) => {
//     const allUrls = await URL.find({});
//     return res.render('home',{
//         urls: allUrls,
//     })
// })

app.use('/url', restrictTo(["NORMAL", "ADMIN"]), urlRoute)
app.use('/', staticRoute)
app.use('/user', userRoute)

app.get('/url/:shortId', async(req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    },
    {
        $push: {
            visitHistory: {
                timestamp: Date.now(),
            }
        }
    })
    res.redirect(entry.redirectURL)
})

app.listen(PORT, () => console.log(`Server is listening at ${PORT}`))