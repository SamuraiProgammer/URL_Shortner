const mongoose = require("mongoose")

const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        unique: true,
        require: true
    },
    redirectedURL: {
        type: String,
        required: true
    }
    ,
    history: [
            {timestamp:{type: Number}}
    ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
},
{
    timestamps: true
})

const URL = mongoose.model("url",urlSchema)

module.exports = URL;