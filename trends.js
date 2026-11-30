let allTrends = []; // This is a global variable that to store all trends data
let trendsChart = null;

function renderRows(list) {
  const tableBody = document.getElementById("trends-body");
  tableBody.innerHTML = "";

  if (list.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="4" class="text-muted text-center">No years match that search.</td></tr>';
    return;
  }

  for (const entry of list) {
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
}

function createChart(list) {
  const canvas = document.getElementById("trends-chart");

  trendsChart = new Chart(canvas, {
    type: "line",
    data: {
      labels: list.map(function (entry) {
        return entry.year;
      }),
      datasets: [
        {
          label: "Filed",
          data: list.map(function (entry) {
            return entry.filed;
          }),
          borderColor: "#0d6efd",
          backgroundColor: "#0d6efd",
          tension: 0.2
        },
        {
          label: "Grants",
          data: list.map(function (entry) {
            return entry.grants;
          }),
          borderColor: "#198754",
          backgroundColor: "#198754",
          tension: 0.2
        },
        {
          label: "Denials",
          data: list.map(function (entry) {
            return entry.denials;
          }),
          borderColor: "#dc3545",
          backgroundColor: "#dc3545",
          tension: 0.2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });
}

async function fetchYearlyTrends() {
  const tableBody = document.getElementById("trends-body");

  try {
    const response = await fetch("https://www.openimmigration.us/data/yearly-trends.json");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    allTrends = data;
    renderRows(allTrends);
    createChart(allTrends);
  } catch (error) {
    console.error("Error fetching yearly trends:", error);
    tableBody.innerHTML = '<tr><td colspan="4" class="text-danger text-center">Data unavailable, please try refreshing.</td></tr>';
  }
}

const searchInput = document.getElementById("year-search");
searchInput.addEventListener("input", function () {
  const query = searchInput.value.trim();
  const filtered = allTrends.filter(function (entry) {
    return String(entry.year).includes(query);
  });
  renderRows(filtered);

  if (trendsChart) {
    trendsChart.data.labels = filtered.map(function (entry) {
      return entry.year;
    });
    trendsChart.data.datasets[0].data = filtered.map(function (entry) {
      return entry.filed;
    });
    trendsChart.data.datasets[1].data = filtered.map(function (entry) {
      return entry.grants;
    });
    trendsChart.data.datasets[2].data = filtered.map(function (entry) {
      return entry.denials;
    });
    trendsChart.update();
  }
});

fetchYearlyTrends();