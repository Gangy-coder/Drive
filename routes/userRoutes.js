const express = require('express')
const { body, validationResult } = require('express-validator');

const router = express.Router()

router.get('/', (req, res) => {
    res.send('The home page')
})

router.get('/register', (req, res) => {
    res.render('register')
})

router.post('/register', 
    body('email').trim().isEmail(),
    body('password').trim().isLength({ min :  5 }),
    body('username').trim().isLength({ min :  3 }),
    (req, res) => {

        const errors = validationResult(req)
        
        if(!errors.isEmpty())
        {
            return res.status(400).json({
                errors: errors.array(),
                message: 'Inavalid Data'
            })
        }

        res.send(errors)
})

module.exports = router