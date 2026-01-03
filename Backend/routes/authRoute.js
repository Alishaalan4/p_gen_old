import express from 'express'
import { RegisterUser , LoginUser , LogOut } from '../controllers/authController.js'
import { verifyToken } from '../Middleware/verifyToken.js'
export const authRouter = express.Router()

authRouter.post('/register',RegisterUser)
authRouter.post('/Login',LoginUser)
authRouter.post('/LogOut',verifyToken,LogOut)