const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "AdmitGuard API",
      version: "1.0.0",
      description: "Admission Data Validation & Compliance System",
    },
    servers: [
      {
        url: "http://localhost:5002",
      },
    ],
    components: {
      schemas: {
        Application: {
          type: "object",
          required: ["fullName", "email", "phone", "dob", "qualification", "graduationYear", "scoreType", "scoreValue", "screeningScore", "interviewStatus", "aadhaar", "offerSent"],
          properties: {
            _id: { type: "string", description: "Auto-generated ID" },
            fullName: { type: "string" },
            email: { type: "string", format: "email" },
            phone: { type: "string" },
            dob: { type: "string", format: "date-time" },
            qualification: { type: "string" },
            graduationYear: { type: "number" },
            scoreType: { type: "string", enum: ["Percentage", "CGPA"] },
            scoreValue: { type: "number" },
            screeningScore: { type: "number" },
            interviewStatus: { type: "string" },
            aadhaar: { type: "string" },
            offerSent: { type: "string", enum: ["Yes", "No"] },
            exceptions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: { type: "string" },
                  rule: { type: "string" },
                  message: { type: "string" }
                }
              }
            },
            exceptionCount: { type: "number" },
            rationale: { type: "string" },
            ruleVersion: { type: "string" },
            finalStatus: { type: "string", enum: ["Pending", "Approved", "Manual Review", "Rejected"] },
            operatorRemarks: { type: "string" },
            reviewedAt: { type: "string", format: "date-time" },
            submittedAt: { type: "string", format: "date-time" }
          }
        },
        Error: {
          type: "object",
          properties: {
            message: { type: "string" },
            error: { type: "string" }
          }
        }
      }
    }
  },
  apis: ["./routes/*.js"], // where your routes are
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;