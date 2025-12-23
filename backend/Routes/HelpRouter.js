import { Router } from "express";
import { Auth } from "../middlewares/Authmiddleware.js";
import { help } from "../controllers/HelpController.js";
const router = Router()

router.post("/",Auth,help)

export {router}