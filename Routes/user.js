const express = require('express')
const {register, login} = require('../Controller/user')
const createMeeting = require('../Controller/meetingControler')
const meetingResponding = require('../Controller/accept-decline')
const updateMeeting = require('../Controller/update')
const meetingDeleted = require('../Controller/delete')
const getMeeting = require('../Controller/allmeeting')
const getUserById = require('../Controller/getuserbyid')
const getSingleMeeting = require('../Controller/singlemeeting')
const router = express.Router()

router.get('/', getMeeting)
router.get('/:id', getSingleMeeting)
router.post('/register', register)
router.post('/login', login)
router.post('/create/meetings', createMeeting)
router.get('/user/:id', getUserById)
router.post('/meetings/responds/:id', meetingResponding)
router.patch('/meetings/update/:id', updateMeeting)
router.delete('/meetings/delete/:id', meetingDeleted)




module.exports = router