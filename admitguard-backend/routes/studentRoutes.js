const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /:
 *   get:
 *     summary: Welcome message for students
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", (req, res) => {
    res.json({ message: "Welcome to AdmitGuard Student Portal" });
});

module.exports = router;
