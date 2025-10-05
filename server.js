const express = require('express')
const userRouter = require('./routes/userRoutes.js')
const dotenv = require('dotenv')
const connectToDB = require('./config/db.js')
const cookie_parser = require('cookie-parser')
const indexRouter = require('./routes/indexRouter.js')

dotenv.config()
connectToDB()

const app = express()

app.set('view engine', 'ejs')

app.use(express.json())
app.use(cookie_parser())
app.use(express.urlencoded({extended : true}))

app.use('/', indexRouter)
app.use('/user', userRouter)



app.listen(3000, () => {
    console.log('Server started on Port 3000')
})