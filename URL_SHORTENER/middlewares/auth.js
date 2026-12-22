const {getUser} = require('../service/auth')

async function restrictToLoggedInUserOnly(req, res, next){
    // const userUid = req.cookies?.uid;

    const userUid = req.headers['Authorization'];

    if(!userUid) return res.redirect('/login');

    const token = userUid.split('Bearer ')[1]; // Bearer [23u1232ukhdjdh] => an array of 2 index

    // const user = await getUser(userUid)
    const user = await getUser(token);

    if(!user) return res.redirect('/login');

    req.user = user;
    next();

}

async function checkAuth(req, res, next){
    // const userUid = req.cookies?.uid;

    // const user = await getUser(userUid)

    // req.user = user;
    // next();

    // const token = req.cookies?.uid;
    const userUid = req.headers['authorization'];

     if (!userUid) {
        req.user = null;
        return next();
    }

    const token = userUid.split('Bearer ')[1];

    if (!token) {
        req.user = null;
        return next();
    }

    try {
        const user = getUser(token);
        req.user = user;
    } catch (err) {
        req.user = null;
    }
    return next();
}

module.exports = {
    restrictToLoggedInUserOnly,
    checkAuth
}