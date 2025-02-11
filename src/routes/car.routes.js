import { addCar, bookCar, getAllCars, getCarByID, unbookCar } from "../controllers/car.controller.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyAuthJwt } from "../middlewares/adminAuth.middleware.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const router = Router()

router.route("/add-car").post(verifyAuthJwt,upload.array("images",5),addCar)
router.route("/get-all-cars").get(getAllCars)
router.route("/get-car/:carId").get(getCarByID)
router.route("/book-car/:carId").get(verifyJwt,bookCar)
router.route("/unbook-car/:carId").get(verifyJwt,unbookCar)


export default router