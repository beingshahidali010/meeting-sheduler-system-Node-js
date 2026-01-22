const mongoose = require('mongoose')

function connectDB() {
    mongoose.connect(process.env.MONGODB_URI).then(() =>{
        console.log('DATABASE CONNECTED SUCCESSFULLY');
    }).catch(err => {
        console.log(`ERROR IN DATABASE: ${err}`);
    })
    
}

module.exports = connectDB