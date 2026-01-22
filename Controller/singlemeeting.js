const Meeting = require("../Model/meetingSchema")

const getSingleMeeting = async (req, res) => {
    const id = req.params.id
    const meetingId = await Meeting.findById(id)
    res.status(200).send(meetingId)
}

module.exports = getSingleMeeting