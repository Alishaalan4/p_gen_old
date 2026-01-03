import express from 'express'
import { verifyToken } from "../Middleware/verifyToken.js";
import { dashboardCheck } from '../controllers/dashboardControllers.js';

export const dashboardRoute = express.Router()
dashboardRoute.get('/dashboard',verifyToken,dashboardCheck)
