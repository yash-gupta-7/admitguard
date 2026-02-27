const express = require("express");
const router = express.Router();
const ruleController = require("../controllers/ruleController");

/**
 * @swagger
 * /api/rules:
 *   get:
 *     summary: Get system rules
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", ruleController.getRules);

/**
 * @swagger
 * /api/rules:
 *   patch:
 *     summary: Update system rules
 *     responses:
 *       200:
 *         description: Success
 */
router.patch("/", ruleController.updateRules);

module.exports = router;
