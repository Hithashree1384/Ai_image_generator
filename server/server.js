import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import userRouter from './Routes/userRouter.js'
import imageRouter from './Routes/imageRoute.js'


const port=process.env.PORT||4000
const app=express();

app.use(express.json())

app.use(cors())
await connectDB()

app.use('/api/user',userRouter)

app.use('/api/image',imageRouter)

app.get('/',(req,res)=>{
    res.send('Api working')
})

app.listen(port,()=>{
    console.log(`Server Started on port :${port}`)
})