const SystemRule = require("../models/SystemRule");

// Get the current rules (always returns one document, creates if doesn't exist)
exports.getRules = async (req, res) => {
    try {
        let rules = await SystemRule.findOne();
        if (!rules) {
            rules = new SystemRule();
            await rules.save();
        }
        res.json(rules);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update rules
exports.updateRules = async (req, res) => {
    try {
        const {
            minGradYear,
            maxGradYear,
            minPercentage,
            minCGPA,
            exceptionThreshold,
            minScreeningScore
        } = req.body;

        let rules = await SystemRule.findOne();
        if (!rules) {
            rules = new SystemRule();
        }

        if (minGradYear !== undefined) rules.minGradYear = minGradYear;
        if (maxGradYear !== undefined) rules.maxGradYear = maxGradYear;
        if (minPercentage !== undefined) rules.minPercentage = minPercentage;
        if (minCGPA !== undefined) rules.minCGPA = minCGPA;
        if (exceptionThreshold !== undefined) rules.exceptionThreshold = exceptionThreshold;
        if (minScreeningScore !== undefined) rules.minScreeningScore = minScreeningScore;

        rules.updatedAt = new Date();
        const updatedRules = await rules.save();

        res.json(updatedRules);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
