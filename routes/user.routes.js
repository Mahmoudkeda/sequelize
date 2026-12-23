const express = require("express");
const router = express.Router();

const {
    signup,
    updateOrCreateUser,
    getUserByEmail,
    getUserById
} = require("../controllers/user.controller");

router.post("/signup", signup);
router.put("/:id", updateOrCreateUser);
router.get("/by-email", getUserByEmail);
router.get("/:id", getUserById);

module.exports = router;