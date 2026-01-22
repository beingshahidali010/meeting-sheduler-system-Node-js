const mongoose = require('mongoose')

const meetingSchema = new mongoose.Schema({
    meetingTitle: {
        type: String,
        required: [true, 'Please fill the Name field']
    },
    meetingDetails:{
        type:String,
        required: [true, 'Add the meeting Description']
    },
    meetingDate:{
        type: Date,
        required: [true, 'Fill the Date field']
    },
    meetingDuration:{
        type: String,
        required:[true, 'Add the meeting Duration']
    },
    meetingLocation:{
        type: String,
        required:[true, 'Add the meeting location']
    },
    meetingMembers:[{
        name: String,
        email: String,
        status:{
            type: String,
            role:['Pending', 'Accepted', 'Declined'],
            default:'Pending'
        }
    }
],
    createdBy:[{
        name: String,
        email: String,
        status: String
    }
],


})


const Meeting = mongoose.model('Meeting', meetingSchema)
module.exports = Meeting