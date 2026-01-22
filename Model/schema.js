const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    Name:{
        type:String,
        required:[true, 'Please fill the field'],
        minLength:[3, 'Name should be at least 3 characters']
    },
    email:{
        type:String,
        required:[true, 'Please fill the email field']
    },
    status:{
        type: String,
        role:['employee', 'manager'],
        required: true
    },
    password:{
        type:String,
        required:[true, 'Pleas fill the password field'],
        minLength:[8, 'Password should be at least 8 characters']
    }
}, {timestamps: true})

const userModel = mongoose.model('user', userSchema)
module.exports = userModel
