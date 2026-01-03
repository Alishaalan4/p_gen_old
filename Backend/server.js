import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { authRouter } from './routes/authRoute.js'
import { passwordRoute } from './routes/passwordRoute.js'
import { dashboardRoute } from './routes/dashboard.js'
dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())

const PORT = process.env.PORT
const MONGODB_URI = process.env.MONGODB_URI


app.use('/api/auth', authRouter)
app.use('/api/password', passwordRoute)
app.use('/api/app', dashboardRoute)



app.listen(PORT, () => console.log(`Server is running on port http://localhost:${PORT}`)
).on('error', (err) => { 'server Error: ', err })

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Successfully Connected to MongoDB')
    }).catch((err) => {
        console.log(`Failed to connect to MongoDB: ${err} `)
    })

