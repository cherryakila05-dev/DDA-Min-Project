let alerts = [];

// Add new alert
document.getElementById("add-alert").addEventListener("click", () => {
  const type = document.getElementById("type").value.trim();
  const severity = parseFloat(document.getElementById("severity").value);
  const population_density = parseFloat(document.getElementById("population_density").value);
  const urgency = parseFloat(document.getElementById("urgency").value);

  if (!type || isNaN(severity) || isNaN(population_density) || isNaN(urgency)) {
    alert("Please fill in all fields correctly!");
    return;
  }

  alerts.push({ type, severity, population_density, urgency });
  renderAlerts();
  clearInputs();
});

// Prioritize alerts
document.getElementById("prioritize-alerts").addEventListener("click", () => {
  if (alerts.length === 0) {
    alert("Please add some alerts first!");
    return;
  }

  const prioritized = alerts.map(a => {
    const priority_score = (a.severity * 0.5) + (a.population_density * 0.3) + (a.urgency * 0.2);
    return { ...a, priority_score: priority_score.toFixed(2) };
  });

  prioritized.sort((a, b) => b.priority_score - a.priority_score);

  renderPriorities(prioritized);
});

// Display entered alerts
function renderAlerts() {
  const list = document.getElementById("alert-list");
  list.innerHTML = "";
  alerts.forEach((alert, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${alert.type}</strong> — 
                    Severity: ${alert.severity}, 
                    Pop: ${alert.population_density}, 
                    Urgency: ${alert.urgency}`;
    list.appendChild(li);
  });
}

// Display prioritized alerts
function renderPriorities(prioritized) {
  const list = document.getElementById("priority-list");
  list.innerHTML = "";
  prioritized.forEach((alert, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<b>${i + 1}. ${alert.type}</b> — Priority Score: ${alert.priority_score}`;
    list.appendChild(li);
  });
}

// Clear input fields
function clearInputs() {
  document.getElementById("type").value = "";
  document.getElementById("severity").value = "";
  document.getElementById("population_density").value = "";
  document.getElementById("urgency").value = "";
}
