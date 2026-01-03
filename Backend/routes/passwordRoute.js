import express from 'express'
import { generatePassword } from '../controllers/passwordController.js'
import {verifyToken} from '../Middleware/verifyToken.js'

export const passwordRoute = express.Router()
passwordRoute.post('/generate',verifyToken,generatePassword)