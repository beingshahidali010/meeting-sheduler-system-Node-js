const Meeting = require("../Model/meetingSchema");
const userModel = require("../Model/schema")


const meetingResponding = async (req, res) => {

    const {userId, meetingId, status} = req.body
    const user =await userModel.findById(userId);
    // user exists or not 
    if(!user){
        return res.status(404).json({
            succes: false, 
            msg: "User not found"
        })
    }
    // only employe can responds back
    if(user.status !== 'employee'){
        return res.status(403).json({
            succes: false, 
            msg: 'Only employee can respond back on meeting'
        })
    }

    const meeting = await Meeting.findById(meetingId)
    // meeting exist or not 
    if(!meeting){
        return res.status(404).json({
            succes: false, 
            msg: 'Meeting not found'
        })
    }
    //check meetingMembers user
    const member = meeting.meetingMembers.find(m => m.email === user.email)
    if(!member){
        return res.status(400).json({
            succes: false, 
            msg: `You are not inviting in this meeting`
        })
    } 

    member.status = status;
    await meeting.save();

    res.status(200).json({
        succes: true,
        msg: `Meeting ${status} Successfully`,
        meeting
    })
    if(member.email !== user.email){
        res.status(403).json({
            succes: false,
            msg: 'Invalid User ID'
        })
    }
}

module.exports = meetingResponding