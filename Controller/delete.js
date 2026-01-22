const Meeting = require("../Model/meetingSchema")
const userModel = require("../Model/schema")


const meetingDeleted = async (req, res) => {
    const { id } = req.params
    const { userId } = req.body
    const user = await userModel.findById(userId)
    if(!userId){
        return res.status(404).json({
            succes: false, 
            msg: 'User Id is required'
        })
    }
    if(!user){
        return res.status(404).json({
            succes: false,
            msg: 'User is not found'
        })
    }
    if(user.status.toLocaleLowerCase() !== 'manager'){
        return res.status(403).json({
            succes: false, 
            msg: 'Only Manager can delete this meeting'
        })
    }

    const meeting = await Meeting.findByIdAndDelete(id)
    if(!meeting){
        return res.status(404).json({
            succes: false,
            msg: "Meeting not found"
        })
    }
    res.status(200).json({
        succes: true,
        msg: "Meeting Deleted Successfully"
    })
}


module.exports = meetingDeleted