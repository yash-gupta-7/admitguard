const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  marksPercentage: Number,

  // Rule Engine Fields
  exceptions: [
    {
      field: String,
      rule: String,
      message: String
    }
  ],

  exceptionCount: {
    type: Number,
    default: 0
  },

  rationale: {
    type: String
  },

  ruleVersion: {
    type: String,
    default: "v1"
  },

  eligibilityStatus: {
    type: String,
    enum: ["Eligible", "Not Eligible"],
    default: "Eligible"
  },

  finalStatus: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },

  operatorRemarks: String,
  reviewedAt: Date,

  submittedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Application", applicationSchema);