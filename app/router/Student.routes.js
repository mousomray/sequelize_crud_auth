const express = require('express')
const StudentController = require('../controller/Student.Controller')
// const { Auth } = require('../../middleware/auth')
const router = express.Router()
const { Auth } = require('../middleware/Auth')

router.post('/addstudent', Auth, StudentController.create)
// router.get('/getstudent', Auth, StudentController.getall)
router.get('/getstudent', StudentController.getall)
router.get('/getstudent/:id', Auth, StudentController.getsingle)
router.put('/updatestudent/:id', Auth, StudentController.studentupdate)
router.delete('/deletestudent/:id', Auth, StudentController.studentdelete)

module.exports = router