const jwt = require("jsonwebtoken")
const secretKey = "dfjklasjhf98a3523k523kot9t7ertehrt34y6934htrethert34986"
function setUser(user) {
    return jwt.sign({_id: user._id, email: user.email}, secretKey, {expiresIn: '1h'})
}

function getUser(token) {
    if(!token) return null;
    try {
        return jwt.verify(token, secretKey);
    }
    catch(err) {
        return null;
    }
}

//Session based auth implementation

// const sessionIdToUserIdMap = new Map();

// function setUser(id, user) {
//     sessionIdToUserIdMap.set(id, user);
// }

// function getUser(id) {
//     return sessionIdToUserIdMap.get(id);
// }

 module.exports = {setUser, getUser};