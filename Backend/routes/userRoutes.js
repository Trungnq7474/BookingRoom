const express = require("express");
const router = express.Router();

const { login, getUser, addUser, editUser, deleteUser, getProfile, logout } = require("../controllers/userController.js");

const checkLogin = require("../middlewares/authMiddleware.js");

router.post("/login", login);
router.post("/logout", logout);
router.get("/", getUser);
router.post("/", addUser);
router.put("/:user_id", editUser);
router.delete("/:user_id", deleteUser);
router.get("/me", checkLogin, getProfile);

module.exports = router;