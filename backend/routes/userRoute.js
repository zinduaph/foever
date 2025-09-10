import {  adminUser, loginUser, registerUser } from "../controllers/userControler.js"
import express from 'express'


const UserRouter = express.Router()

UserRouter.post('/register', registerUser)
UserRouter.post('/login', loginUser)
UserRouter.post('/admin', adminUser)

export default UserRouter;