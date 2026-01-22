const userModel = require("../Model/schema")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
        const {Name, email, status, password} = req.body
        const existingUser = await userModel.findOne({email})
        if(existingUser){
            return res.status(400).json({
                succes: false,
                msg:'Email already exists, Use another email'
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({Name, email, status, password: hashedPassword})
        const token = await jwt.sign({
            email: user.email,
            id: user._id
        }, process.env.JWT_SECRET)
        res.status(201).json({
            succes:true,
            msg:'USER REGISTER SUCCESSFULLY'
        })
}

const login = async (req, res) =>{
    const {email, password} = req.body
    const existingUser = await userModel.findOne({email})
    if(!existingUser){
        return res.status(400).json({
            succes: false,
            msg: `User don't exists`
        })
    }
    const matchedPassword = await bcrypt.compare(password, existingUser.password)
    if(!matchedPassword){
        return res.status(400).json({
            succes: false,
            msg: 'Invalid Credentials'
        })
    }
    const token = await jwt.sign({
        email: existingUser.email,
        id: existingUser._id
    }, process.env.JWT_SECRET)
    res.status(201).json({
        succes: true,
        msg:'USER LOGGED SUCCESSFULLY',
        _id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        status: existingUser.status
    })
}

module.exports = {register, login}