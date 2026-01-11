const express = require('express')
// const uploadImage = require('../../helper/imagehandler') // Image handle Area
const Authcontroller = require('../controller/Auth.Controller')
const { Auth } = require('../middleware/Auth')
const router = express.Router()

router.post('/register',  Authcontroller.register) // Register
router.post('/login', Authcontroller.login) // Login
router.get('/dashboard', Auth, Authcontroller.dashboard) // Dashboard Data

module.exports = router