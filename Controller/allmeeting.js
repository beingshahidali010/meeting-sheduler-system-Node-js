const Meeting = require("../Model/meetingSchema")


const getMeeting = async (req, res) => {
    try {
        const meeting = await Meeting.find().sort({meetingData:1});
        res.status(200).json(meeting);
    } catch (error) {
        res.status(500).json({
            succes: false,
            msg: error.message
        })
    }
}

module.exports = getMeeting