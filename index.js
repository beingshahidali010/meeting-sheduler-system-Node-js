require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./DB/connectDB')
const router = require('./Routes/user')
const Meeting = require('./Model/meetingSchema')
const app = express()
const port = process.env.PORT

// DB
connectDB()
//json format 
app.use(express.json())
//cors origin
app.use(cors({origin:'http://localhost:5173'}))
//route
app.use('/', router)

app.get('/', (req, res)=>{
    res.status(200).json({
        succes: true,
        msg:'API WORKING'
    })
})

app.listen(port,()=>{
    console.log(`Server is Up and Runing in Port: ${port}`);
    
})