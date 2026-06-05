const mongoose = require('mongoose');
const User = require("./user")

const urlschema = new mongoose.Schema({
    redirectUrl: {
        required: true,
        type: String,
        unique: true

    },
    shortId: {
        type: String,
        unique: true,
        required: true
    },
    visitHistory: [{
        timestamp: {type: Number},
        ip: {type: String}
        

    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'    
    }

},{timestamps: true});

const Url = mongoose.model('Url', urlschema);
module.exports = Url;