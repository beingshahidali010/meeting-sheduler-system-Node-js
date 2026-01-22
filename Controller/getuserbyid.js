const userModel = require("../Model/schema");

const getUserById = async (req, res) => {
    const {id} = req.params
    try {
        const user = await userModel.findById(id)
        if(!user){
            return res.status(404).json({
                succes: false,
                mag: 'User Not Found'
            })
        }
        res.status(200).json({
            succes:true,
            msg: 'User is Manager',
            user
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports = getUserById