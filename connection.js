const mongoose = require("mongoose")
mongoose.set("strictQuery", true);  //to OFF the warning that we receive on running the app
async function getConnection(url) {
    return mongoose.connect(url)
}

module.exports = getConnection;