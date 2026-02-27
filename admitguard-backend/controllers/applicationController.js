const Application = require("../models/Application");

// Create Application
exports.createApplication = async (req, res) => {
  try {
    const {
      fullName, email, phone, dob, qualification, graduationYear,
      scoreType, scoreValue, screeningScore, interviewStatus,
      aadhaar, offerSent, exceptions = [], rationale
    } = req.body;

    const exceptionCount = exceptions.length;

    if (exceptionCount > 0 && (!rationale || rationale.length < 15)) {
      return res.status(400).json({
        message: "Rationale must be at least 15 characters when exceptions are applied."
      });
    }

    if (interviewStatus === "Rejected") {
      return res.status(400).json({
        message: "Application blocked: Interview Status is Rejected"
      });
    }

    let finalStatus = "Auto-Approved";
    if (exceptionCount > 2) {
      finalStatus = "Manual Review";
    }

    const newApplication = new Application({
      fullName, email, phone, dob, qualification, graduationYear,
      scoreType, scoreValue, screeningScore, interviewStatus,
      aadhaar, offerSent, exceptions, exceptionCount, rationale,
      finalStatus
    });

    const savedApplication = await newApplication.save();

    res.status(201).json(savedApplication);

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: "Email must be unique. Duplicate entry found." });
    }
    res.status(400).json({ error: error.message });
  }
};

// Get All Applications
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ submittedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Review Application
exports.reviewApplication = async (req, res) => {
  try {
    const { finalStatus, operatorRemarks } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.finalStatus = finalStatus;
    application.operatorRemarks = operatorRemarks || "";
    application.reviewedAt = new Date();

    const updatedApplication = await application.save();

    res.json(updatedApplication);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};