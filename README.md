# U.S. Immigration Court Facts — CSC 225 Final Project (Fall 2026)

This project shows U.S. immigration court case totals and asylum decisions from public government data on openimmigration.us.

## Project Progress (Steps 1–10)

- Step 1 — Project Setup:
  - What happened: I started with an empty folder and needed to set up my files and GitHub repo.
  - How I solved it: I created the CSC225-Rebuild repository with index.html, overview.js, and README.md.

- Step 2 — Title and Intro Paragraph:
  - What happened: The homepage was blank and needed a title and short intro.
  - How I solved it: I added the main heading (U.S. Immigration Court Facts) and a short paragraph in my own words explaining what the page is for.

- Step 3 — Adding Bootstrap and the Green Banner:
  - What happened: The page needed styling and a main summary box at the top for the biggest numbers.
  - How I solved it: I linked Bootstrap 5.3.3 in index.html and built the green banner for Total Immigration Court Cases and Total Asylum Grants.

- Step 4 — Fetching Live Data and Matching JSON Fields:
  - What happened: The page needed real numbers from stats.json instead of empty text, and the labels had to match the real names inside stats.json.
  - How I solved it: I wrote fetchImmigrationData() in overview.js to fetch openimmigration.us/data/stats.json, used .toLocaleString() so the numbers show with commas, and matched my HTML IDs to the exact field names (totalCases, asylumGranted, asylumDenied, removalOrders, voluntaryDeparture, adminClosure).

- Step 5 — Four Outcome Cards and Loops:
  - What happened: I needed four colored cards for the other case outcomes, my numbers looked too small, repeating document.getElementById six times was messy, and my container div was missing a closing tag.
  - How I solved it: I built the four cards, used a fields object with Object.entries() and Object.values() loops to fill them, added Bootstrap classes (fs-1, fs-2, fs-3, fw-bold) so the numbers stand out, and added the missing closing div tag.

- Step 6 — Testing Error Handling:
  - What happened: I needed to test if the catch block worked when the link broke, I accidentally had a duplicate function declaration in overview.js, and the old error text was not clear for visitors.
  - How I solved it: I removed the duplicate declaration, changed the URL in fetch to a wrong address (statss.json) to check that the Console caught the 404 error, changed the fallback text to "Data unavailable, please try refreshing.", and put the right URL back in fetch.

- Step 7 — Yearly Trends Page:
  - What happened: I needed a second page to show 37 years (1990–2026) of filings, grants, and denials from yearly-trends.json, and the tbody ID had to match so the table would not stay empty.
  - How I solved it: I created trends.html with id="trends-body" on the tbody so document.getElementById("trends-body") in trends.js finds the right spot. In trends.js, for (const entry of trends) goes through the JSON list one year at a time, document.createElement builds a new tr row and four td cells, .textContent puts each number in its cell, and appendChild puts the td cells into the tr row and the row into trends-body. I also tested a broken URL in fetch to confirm the error message worked before putting the right URL back.

  - Step 8 — Year Search Filter:
  - What happened: I needed a way for visitors to filter the 37-year table by year, the full JSON list had to stay available outside fetchYearlyTrends(), and an empty search needed a clear message instead of a blank table.
  - How I solved it: I added an input box with id="year-search" above the table in trends.html. In trends.js, I saved the fetched list in an outer allTrends variable, moved the row-building loop into renderRows(list) so it clears trends-body before drawing rows, added an input listener on year-search to filter allTrends by matching years, and showed "No years match that search." when the filtered list is empty.

  - Step 9 — Yearly Trends Line Chart:
  - What happened: I needed a line chart on the trends page that shows the same data as the table and updates when the user searches, and the chart also looked narrow inside the card until I gave it a fixed height and responsive options.
  - How I solved it: I added the Chart.js script tag from jsDelivr in trends.html and placed a canvas with id="trends-chart" inside a card and a fixed-height div (350px). In trends.js, I stored the chart in an outer trendsChart variable, created it once in createChart(list) using .map() for the years and each dataset (Filed, Grants, Denials), added responsive: true and maintainAspectRatio: false in options so it fills the full card width, and updated the chart's labels, data, and trendsChart.update() inside the search listener.

  - Step 10 — Publishing Live on GitHub Pages:
  - What happened: The project files were pushed to GitHub, and I needed to publish the website online so visitors and my instructor can view both pages in a browser.
  - How I solved it: I opened my CSC225-FinalProject repository Settings, went to Pages, selected the master branch and / (root) folder, clicked Save, and verified that both index.html and trends.html load live with real data and working search/chart features at https://christodollars1-beep.github.io/CSC225-FinalProject/.
