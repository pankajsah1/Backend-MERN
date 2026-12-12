const express = require('express')
const urlRoute = require('./routes/url')
const {connectToMongoDb} = require('./connections')
const URL = require('./models/url')

const app = express();
const PORT = 8000

connectToMongoDb('mongodb://localhost:27017/short-url')
.then(()=> console.log('mongoDB connected'))
.catch((err) => console.log('mongo error', err))

app.use(express.json())

app.use('/url', urlRoute)

app.get('/:shortId', async(req, res) => {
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