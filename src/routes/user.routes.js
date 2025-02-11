import { Router } from "express";
import { registerUser,loginUser,logoutUser,checkBackend, isLoggedIn } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router()

router.route("/register").post(upload.none(),registerUser)
router.route("/check").post(checkBackend)

router.route("/login").post(upload.none(),loginUser)
router.route("/logout").post(verifyJwt,logoutUser)
router.route("/isLoggedIn").get(verifyJwt,isLoggedIn)


export default router