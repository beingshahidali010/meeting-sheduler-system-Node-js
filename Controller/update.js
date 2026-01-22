const Meeting = require("../Model/meetingSchema")
const userModel = require("../Model/schema")


const updateMeeting = async (req, res) =>{
    const {
        userId,
        meetingId,
        meetingTitle,
        meetingDetails,
        meetingDate,
        meetingDuration,
        meetingLocation,
        meetingMembers
    } = req.body
    //fecth the user schema 
    const user = await userModel.findById(userId)
    // user exists or not 
    if(!user){
        return res.status(404).json({
            succes: false,
            msg: "User not found"
        })
    }
    // condition update the meeting 
    if(user.status !== 'manager'){
        return res.status(403).json({
            succes: false,
            msg: 'Only Manager can Update the Meetings'
        })
    }
    //fecth the meeting schema
    const meeting = await Meeting.findById(meetingId)
    //check meeting exists or not 
    if(!meeting){
        return res.status(404).json({
            succes: false,
            msg: 'Meeting not found'
        })
    }
    // update meeting code
    if(meetingTitle) meeting.meetingTitle = meetingTitle ; 
    if(meetingDetails) meeting.meetingDetails = meetingDetails ; 
    if(meetingDate) meeting.meetingDate = meetingDate ; 
    if(meetingDuration) meeting.meetingDuration = meetingDuration ; 
    if(meetingLocation) meeting.meetingLocation = meetingLocation ; 
    if(meetingMembers) meeting.meetingMembers = meetingMembers ; 

    await meeting.save();
    res.status(200).json({
        succes: true,
        msg: 'Meeting update successfully',
        meeting
    })
}

module.exports = updateMeeting