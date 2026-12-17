const {getUser} = require('../service/auth')

async function restrictToLoggedInUserOnly(req, res, next){
    const userUid = req.cookies?.uid;

    console.log("Cookie received:", userUid);

    if(!userUid) return res.redirect('/login');

    const user = await getUser(userUid)

    console.log("User found:", user);
    if(!user) return res.redirect('/login');

    req.user = user;
    next();

}

async function checkAuth(req, res, next){
    // const userUid = req.cookies?.uid;

    // const user = await getUser(userUid)

    // req.user = user;
    // next();

    const token = req.cookies?.uid;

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