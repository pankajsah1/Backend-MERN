const {getUser} = require('../service/auth')

function checkForAuthentication(req, res, next){
    // const authorizationHeaderValue = req.headers['authorization'];
    const tokenCookie = req.cookies?.token;
    req.user = null;
    // if(!authorizationHeaderValue || !authorizationHeaderValue.startsWith("Bearer")){
    //     return next();
    // }

    if(!tokenCookie) return next();

    // const token = authorizationHeaderValue.split('Bearer ')[1];
    const user = getUser(tokenCookie);

    req.user = user;
    next();
}

function restrictTo(roles = []){
    return function (req, res, next){
        if(!req.user) return res.redirect("/login");
        if(!roles.includes(req.user.role)) return res.end("UnAuthorized");
        return next();
    }
}

// async function restrictToLoggedInUserOnly(req, res, next){
//     // const userUid = req.cookies?.uid;
//     const userUid = req.headers['Authorization'];

//     if(!userUid) return res.redirect('/login');

//     const token = userUid.split('Bearer ')[1]; // Bearer [23u1232ukhdjdh] => an array of 2 index

//     // const user = await getUser(userUid)
//     const user = await getUser(token);

//     if(!user) return res.redirect('/login');

//     req.user = user;
//     next();
// }

// async function checkAuth(req, res, next){
//     // const userUid = req.cookies?.uid;

//     // const user = await getUser(userUid)

//     // req.user = user;
//     // next();

//     // const token = req.cookies?.uid;
//     const userUid = req.headers['authorization'];

//      if (!userUid) {
//         req.user = null;
//         return next();
//     }

//     const token = userUid.split('Bearer ')[1];

//     if (!token) {
//         req.user = null;
//         return next();
//     }

//     try {
//         const user = getUser(token);
//         req.user = user;
//     } catch (err) {
//         req.user = null;
//     }
//     return next();
// }

module.exports = {
    // restrictToLoggedInUserOnly,
    // checkAuth
    checkForAuthentication,
    restrictTo,
}