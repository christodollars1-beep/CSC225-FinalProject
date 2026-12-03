let allTrends = []; // Global store for all trends data
let trendsChart = null;
let sortKey = "year";          // Current column to sort by
let sortDirection = "asc";     // "asc" or "desc"

function sortBy(list, key, direction) {
  return [...list].sort(function (a, b) {
    const result = a[key] - b[key];
    return direction === "desc" ? -result : result;
  });
}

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

function updateChart(list) {
  if (!trendsChart) return;

  trendsChart.data.labels = list.map(function (entry) {
    return entry.year;
  });
  trendsChart.data.datasets[0].data = list.map(function (entry) {
    return entry.filed;
  });
  trendsChart.data.datasets[1].data = list.map(function (entry) {
    return entry.grants;
  });
  trendsChart.data.datasets[2].data = list.map(function (entry) {
    return entry.denials;
  });
  trendsChart.update();
}

// Applies the search filter and the current sort, then updates the table and chart
function applyView() {
  const query = document.getElementById("year-search").value.trim();
  const fromValue = document.getElementById("year-from").value;
  const toValue = document.getElementById("year-to").value;
  const fromYear = fromValue === "" ? -Infinity : Number(fromValue);
  const toYear = toValue === "" ? Infinity : Number(toValue);

  const filtered = allTrends.filter(function (entry) {
    const matchesText = String(entry.year).includes(query);
    const matchesRange = entry.year >= fromYear && entry.year <= toYear;
    return matchesText && matchesRange;
  });
  const sorted = sortBy(filtered, sortKey, sortDirection);

  renderRows(sorted);
  updateChart(sorted);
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
    applyView();
    if (!trendsChart) {
      createChart(sortBy(allTrends, sortKey, sortDirection));
    }
  } catch (error) {
    console.error("Error fetching yearly trends:", error);
    tableBody.innerHTML = '<tr><td colspan="4" class="text-danger text-center">Data unavailable, please try refreshing.</td></tr>';
  }
}

const searchInput = document.getElementById("year-search");
searchInput.addEventListener("input", applyView);

const sortSelect = document.getElementById("sort-key");
sortSelect.addEventListener("change", function () {
  sortKey = sortSelect.value;
  applyView();
});

document.getElementById("year-from").addEventListener("input", applyView);
document.getElementById("year-to").addEventListener("input", applyView);

const directionButton = document.getElementById("sort-direction");
directionButton.addEventListener("click", function () {
  sortDirection = sortDirection === "asc" ? "desc" : "asc";
  directionButton.textContent = sortDirection === "asc" ? "Ascending" : "Descending";
  applyView();
});

fetchYearlyTrends();