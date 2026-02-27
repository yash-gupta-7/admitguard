export const RULES = {
  fullName: {
    hard: [
      { id: "NAME_REQ", validate: (v) => v.trim().length >= 2, message: "Full name must be at least 2 characters." },
      { id: "NAME_NO_NUM", validate: (v) => !/\d/.test(v), message: "Full name cannot contain numbers." }
    ]
  },
  email: {
    hard: [
      { id: "VALID_EMAIL", validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Valid email required." }
    ]
  },
  phone: {
    hard: [
      { id: "PHONE_FORMAT", validate: (v) => /^[6-9]\d{9}$/.test(v), message: "Must be a 10-digit Indian mobile number starting with 6,7,8, or 9." }
    ]
  },
  dob: {
    hard: [
      { id: "DOB_REQ", validate: (v) => !!v, message: "Date of Birth is required." }
    ],
    soft: [
      {
        id: "DOB_AGE",
        validate: (v) => {
          if (!v) return true;
          const dob = new Date(v);
          const ageDifMs = Date.now() - dob.getTime();
          const ageDate = new Date(ageDifMs);
          const age = Math.abs(ageDate.getUTCFullYear() - 1970);
          return age >= 18 && age <= 35;
        },
        message: "Candidate should be between 18 and 35 years old."
      }
    ]
  },
  qualification: {
    hard: [
      { id: "QUAL_REQ", validate: (v) => ["B.Tech", "B.E.", "B.Sc", "BCA", "M.Tech", "M.Sc", "MCA", "MBA"].includes(v), message: "Qualification must be chosen from the valid options." }
    ]
  },
  graduationYear: {
    hard: [
      { id: "GRAD_REQ", validate: (v) => !!v && !isNaN(v), message: "Graduation year required." }
    ],
    soft: [
      {
        id: "GRAD_RANGE",
        validate: (v, formData, rules) => {
          const year = parseInt(v);
          const min = rules?.minGradYear || 2015;
          const max = rules?.maxGradYear || 2025;
          return year >= min && year <= max;
        },
        message: (rules) => `Graduation year should be between ${rules?.minGradYear || 2015} and ${rules?.maxGradYear || 2025}.`
      }
    ]
  },
  scoreValue: {
    hard: [
      { id: "SCORE_REQ", validate: (v) => v !== "" && !isNaN(v), message: "Score is required." }
    ],
    soft: [
      {
        id: "SCORE_MIN",
        validate: (v, formData, rules) => {
          if (!v || isNaN(v)) return true;
          const val = parseFloat(v);
          if (formData.scoreType === "Percentage") {
            return val >= (rules?.minPercentage || 60);
          } else {
            return val >= (rules?.minCGPA || 6.0);
          }
        },
        message: (rules) => `Score below minimum requirements (${rules?.minPercentage || 60}% or ${rules?.minCGPA || 6.0} CGPA).`
      }
    ]
  },
  screeningScore: {
    hard: [
      { id: "SCR_REQ", validate: (v) => v !== "" && !isNaN(v), message: "Screening score is required." }
    ],
    soft: [
      { id: "SCR_MIN", validate: (v) => parseFloat(v) >= 40, message: "Screening Test Score should be >= 40." }
    ]
  },
  interviewStatus: {
    hard: [
      { id: "INT_REJECT", validate: (v) => v !== "Rejected", message: "Rejected candidates cannot submit the form." },
      { id: "INT_VALID", validate: (v) => ["Cleared", "Waitlisted", "Rejected"].includes(v), message: "Invalid interview status." }
    ]
  },
  aadhaar: {
    hard: [
      { id: "AADHAAR_FORMAT", validate: (v) => /^\d{12}$/.test(v), message: "Aadhaar must be exactly 12 digits." }
    ]
  },
  offerSent: {
    hard: [
      {
        id: "OFFER_VALID",
        validate: (v, formData) => {
          if (v === "Yes") {
            return formData.interviewStatus === "Cleared" || formData.interviewStatus === "Waitlisted";
          }
          return true; // No is fine
        },
        message: 'Cannot send Offer Letter unless Interview Status is "Cleared" or "Waitlisted".'
      }
    ]
  }
};