async function fetchImmigrationData() {

  // This is the implementation for fetching immigration data
  const response = await fetch('https://www.openimmigration.us/data/stats.json');
  const data = await response.json();
  
  document.getElementById("Total-cases").textContent = data.totalCases.toLocaleString();
  document.getElementById("Total-grants").textContent = data.asylumGranted.toLocaleString();
  return data;
  }
  fetchImmigrationData();