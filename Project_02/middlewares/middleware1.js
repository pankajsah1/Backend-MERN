const fs = require('fs');

function logReqRes(filename){
    return (req, res, next) => {
        console.log("This is middleware1");
        req.myUserName = "Pankaj Sah";
        // return res.json({message: "Middleware success!"})
        fs.appendFile(filename, `\n ${Date.now()}: ${req.method}: ${req.path} `, (err, data) => {
            next();
        })
        // next();
    }
}

// function checkMiddleware(){
//     return (req, res, next) => {
//         console.log("This is middleware2", req.myUserName);
//     // return res.send("Hello!")
//     next();
//     }
// }

module.exports = {
    logReqRes,
    // checkMiddleware
}