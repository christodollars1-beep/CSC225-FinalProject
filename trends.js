async function fetchYearlyTrends() {
  const tableBody = document.getElementById("trends-body");

  try {
    const response = await fetch('https://www.openimmigration.us/data/yearly-trends.json');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const trends = await response.json();

    for (const entry of trends) {
      const row = document.createElement("tr");

      const yearCell = document.createElement("td");
      yearCell.textContent = entry.year;

      const filedCell = document.createElement("td");
      filedCell.textContent = entry.filed.toLocaleString();

      const grantsCell = document.createElement("td");
      grantsCell.textContent = entry.grants.toLocaleString();

      const denialsCell = document.createElement("td");
      denialsCell.textContent = entry.denials.toLocaleString();

      row.appendChild(yearCell);
      row.appendChild(filedCell);
      row.appendChild(grantsCell);
      row.appendChild(denialsCell);

      tableBody.appendChild(row);
    }
  } catch (error) {
    console.error('Error fetching yearly trends:', error);
    tableBody.innerHTML = '<tr><td colspan="4" class="text-danger text-center">Data unavailable, please try refreshing.</td></tr>';
  }
}

fetchYearlyTrends();