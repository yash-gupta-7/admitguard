const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dob: { type: Date, required: true },
  qualification: { type: String, required: true },
  graduationYear: { type: Number, required: true },
  scoreType: { type: String, enum: ["Percentage", "CGPA"], required: true },
  scoreValue: { type: Number, required: true },
  screeningScore: { type: Number, required: true },
  interviewStatus: { type: String, required: true },
  aadhaar: { type: String, required: true },
  offerSent: { type: String, enum: ["Yes", "No"], required: true },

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
    default: "v2"
  },

  finalStatus: {
    type: String,
    enum: ["Pending", "Auto-Approved", "Manual Review", "Rejected"],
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