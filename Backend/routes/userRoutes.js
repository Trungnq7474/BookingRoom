const express = require("express");
const router = express.Router();

const { login, getUser, addUser, editUser, editProfile, deleteUser, getProfile, logout } = require("../controllers/userController.js");

const checkLogin = require("../middlewares/authMiddleware.js");

router.post("/login", login);
router.post("/logout", logout);
router.get("/", getUser);
router.post("/", addUser);
router.put("/profile", checkLogin, editProfile);
router.get("/profile", checkLogin, getProfile);
router.put("/:user_id", editUser);
router.delete("/:user_id", deleteUser);

module.exports = router;