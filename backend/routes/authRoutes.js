const express = require("express");

const router = express.Router();

const { register,login,updatePassword } = require("../controllers/authController");
const registerMiddleware = require("../middleware/registermiddleware");
const loginMiddleware = require("../middleware/loginmiddleware");
const authMiddleware = require("../middleware/authmiddleware");
router.post("/register", registerMiddleware , register);
router.post("/login", loginMiddleware, login);
router.put("/update-password",authMiddleware,updatePassword);

module.exports = router;