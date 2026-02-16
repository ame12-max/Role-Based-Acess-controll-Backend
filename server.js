const express = require('express');
const app = express();

const userRouter = require('./routes/userRoute');
const getUserRouter = require('./routes/getUsersRoute')
const postRoute = require('./routes/postRoute')


//midlwares implement here
app.use(express.json());
app.use(express.urlencoded({
    extended:true
}))

//routes implement here
app.use('/api/auth',userRouter)
app.use('/api/users', getUserRouter)
app.use('/api', postRoute)


//server implement here
const PORT = process.env.PORT || 2025
app.listen(PORT , () =>{
    console.log(`server is runing on port ${PORT}`)
})