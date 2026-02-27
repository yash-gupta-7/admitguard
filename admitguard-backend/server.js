const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

mongoose.connect("mongodb://127.0.0.1:27017/admitguard_db")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("Mongo Error:", err));

app.get("/api", (req, res) => {
  res.json({ message: "AdmitGuard Backend Running 🚀" });
});

const applicationRoutes = require("./routes/applicationRoutes");
const ruleRoutes = require("./routes/ruleRoutes");
const studentRoutes = require("./routes/studentRoutes");

app.use("/api/applications", applicationRoutes);
app.use("/api/rules", ruleRoutes);
app.use("/", studentRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});