import { Router } from "express";
import {adminLogin, adminLogout, adminMiddlewareCheck, checkAdmin} from "../controllers/admin.controller.js"
import { upload } from "../middlewares/multer.middleware.js";
import { verifyAuthJwt } from "../middlewares/adminAuth.middleware.js";

const router  = Router()

router.route("/check").get(checkAdmin)
router.route("/admin-login").post(upload.none(),adminLogin)
router.route("/admin-middleware-check").get(verifyAuthJwt,adminMiddlewareCheck)
router.route("/admin-logout").get(verifyAuthJwt,adminLogout)


export default router

