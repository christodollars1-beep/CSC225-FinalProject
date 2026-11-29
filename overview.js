  // This is the implementation for fetching immigration data
  
  async function fetchImmigrationData() {
    const fields = {
    totalCases: "Total-cases",
    asylumGranted: "Total-grants",
    asylumDenied: "Total-denials",
    removalOrders: "Total-removals",
    voluntaryDeparture: "Total-departures",
    adminClosure: "Total-closures"
  };
    try { // This is the implementation for fetching immigration data
     const response = await fetch('https://www.openimmigration.us/data/stats.json');
     if (!response.ok) { // This is Checking if the response is not ok
    throw new Error('Network response was not ok'); // Throw an error if the response is not ok
    } 
    const data = await response.json();
    for (const [key, id] of Object.entries(fields)) {
      document.getElementById(id).textContent = data[key].toLocaleString();
    }
    document.getElementById("last-updated").textContent = "Data current through " + data.lastUpdated;
    } catch (error) {
      console.error('Error fetching immigration data:', error);
      for (const id of Object.values(fields)) {
        document.getElementById(id).textContent = "Data unavailable, please try refreshing.";
      }
      document.getElementById("last-updated").textContent = "Data unavailable, Please try refreshing.";
    }
  }
  fetchImmigrationData(); // Call the function to fetch immigration data