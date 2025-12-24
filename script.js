function checkEligibility() {
  const data = {
    company: document.getElementById("company").value,
    cgpa: parseFloat(document.getElementById("cgpa").value),
    arrears: parseInt(document.getElementById("arrears").value),
    branch: document.getElementById("branch").value,
    year: document.getElementById("year").value,
    internship: document.getElementById("internship").value
  };

  fetch("http://localhost:5000/check-eligibility", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(result => {
      const output = document.getElementById("result");
      output.innerText = result.message;
      output.style.color = result.eligible ? "green" : "red";
    })
    .catch(() => {
      document.getElementById("result").innerText = "Server error!";
    });
}
