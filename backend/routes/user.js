const express = require("express");

const router = express.Router();

const {
    updateProfile,
    getProfile
} = require("../controllers/userController");

router.put("/profile", updateProfile);

router.get("/:id", getProfile);

module.exports = router;