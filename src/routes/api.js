const express = require('express');
const userController = require('../controler/userConroler');
const router = express.Router();

// Define your API routes here
router.post("/create", userController.createUser);
router.get("/getUser", userController.getUser);
router.get("/fetchUser/:id", userController.fetchUser);
router.put("/update/:id", userController.updateUser);
router.delete("/delete/:id", userController.deleteUser);

module.exports = router;