const mongoose = require("mongoose");

const systemRuleSchema = new mongoose.Schema({
    minGradYear: { type: Number, default: 2015 },
    maxGradYear: { type: Number, default: 2025 },
    minPercentage: { type: Number, default: 60 },
    minCGPA: { type: Number, default: 6.0 },
    exceptionThreshold: { type: Number, default: 2 },
    minScreeningScore: { type: Number, default: 40 },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("SystemRule", systemRuleSchema);
