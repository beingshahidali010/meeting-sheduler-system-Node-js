const Meeting = require("../Model/meetingSchema")
const userModel = require("../Model/schema")

const createMeeting = async (req, res) => {
    const {
        userId,
        meetingTitle, 
        meetingDetails, 
        meetingDate, 
        meetingDuration, 
        meetingLocation, 
        meetingMembers, 
        createdBy
    } = req.body

    
    const meetingCreator = await userModel.findById(userId);
    if(!meetingCreator){
        return res.status(404).json({
            succes: false,
            msg: 'User not found'
        })
    };



    if(meetingCreator.status.toLowerCase() !== 'manager'){
        return res.status(403).json({
            succes: false,
            msg: 'Access Denied, Only manager can create meetings'
        })
    }
    const meeting = await Meeting.create({
        meetingTitle,
        meetingDetails,
        meetingDate,
        meetingDuration,
        meetingLocation,
        meetingMembers,
        createdBy : {
            name: meetingCreator.Name,
            email: meetingCreator.email,
            status: meetingCreator.status
        }
    })
    res.status(201).json({
        succes: true,
        msg: "MEETING CREATED SUCCESSFULLY"
    });

}

module.exports = createMeeting