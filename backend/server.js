const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ===============================
// HASH TABLE: Company Rules
// ===============================
const companyRules = {
  TCS: {
    minCgpa: 7.0,
    arrears: 0,
    branches: ["CSE", "IT", "AI", "ECE"],
    years: ["2025", "2026"],
    internshipRequired: false
  },
  Infosys: {
    minCgpa: 6.5,
    arrears: 0,
    branches: ["CSE", "IT", "AI"],
    years: ["2025"],
    internshipRequired: true
  },
  Amazon: {
    minCgpa: 8.0,
    arrears: 0,
    branches: ["CSE", "IT"],
    years: ["2025"],
    internshipRequired: true
  }
};

// ===============================
// API: Check Eligibility
// ===============================
app.post("/check-eligibility", (req, res) => {
  const { company, cgpa, arrears, branch, year, internship } = req.body;

  // Validate input
  if (!company || cgpa == null || arrears == null || !branch || !year) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields"
    });
  }

  // HASH LOOKUP
  const rules = companyRules[company];

  if (!rules) {
    return res.status(404).json({
      success: false,
      message: "Company not found"
    });
  }

  // Eligibility Logic
  let eligible =
    cgpa >= rules.minCgpa &&
    arrears === rules.arrears &&
    rules.branches.includes(branch) &&
    rules.years.includes(year) &&
    (!rules.internshipRequired || internship === "yes");

  if (eligible) {
    return res.json({
      success: true,
      eligible: true,
      message: `Eligible for ${company}`
    });
  } else {
    return res.json({
      success: true,
      eligible: false,
      message: `Not Eligible for ${company}`
    });
  }
});

// ===============================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
