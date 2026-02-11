const {getUser} = require("../service/auth")

async function restrictToLoggedInUsers(req, res, next) {
    const userUid = req.cookies.uid;    //userUid is storing the token from the cookies
    
    // If token doesn't exists
    if(!userUid) {
        return res.redirect("/login");
    }

    // If token exists then get the user from the token
    const user = getUser(userUid);
    
    // If the token is expired
    if(!user) {
        return res.redirect("/login");
    }

    //storing the user details in request object so that we can access it elsewhere.
    req.user = user;
    next();
}

async function checkAuth (req, res, next) {
    const userUid = req.cookies.uid;
    const user = getUser(userUid);
    req.user = user;
    next();
}

module.exports = {
    restrictToLoggedInUsers, checkAuth
}