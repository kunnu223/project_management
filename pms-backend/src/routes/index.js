const express = require("express");
const router = express.Router();

const authRoutes = require("./auth");
const projectRoutes = require("./project");

router.use("/auth", authRoutes);
router.use("/project", projectRoutes);

module.exports = router;
