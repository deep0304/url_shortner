const mongoose = require('mongoose');

async function connectMongoDb(url) {
    try {
        await mongoose.connect(url);
        console.log('Connected to MongoDB successfully');

    }
    catch(err){
        return console.error('Error connecting to MongoDB:', err);
    }
}
module.exports = connectMongoDb;