import { Router } from "express";
import { loginUser,registerUser } from "../controllers/user.controllers.js";

const router = Router();




router.route('/registerUser').post(registerUser)
router.route('/loginUser').post(loginUser)


export default router