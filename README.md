# U.S. Immigration Court Facts (CSC 225 Final Project, Fall 2026)


Created by Oluwatoyin Ajibade

## Project Overview

I built this website to display U.S. immigration court records and asylum decision numbers in a clear, easy-to-browse layout. The data comes from DOJ EOIR FOIA case data (February 2026), served through openimmigration.us. The site is split into two main pages: an Overview page that shows the big-picture case totals, and a Trends page where visitors can look through yearly numbers using a search box, sorting buttons, a year range filter, a line chart, and a separate detail page for each year.

## Live Links

https://github.com/christodollars1-beep/CSC225-FinalProject

https://christodollars1-beep.github.io/CSC225-FinalProject/index.html

https://christodollars1-beep.github.io/CSC225-FinalProject/trends.html

## How to Use the Site

Overview: When you open the home page, you will see cards showing Total Immigration Court Cases, Total Asylum Grants, Total Asylum Denials, Total Removal Orders, Total Voluntary Departures, and Total Admin Closures. Right below the cards, the "Data current through" line tells you the exact date the records were last updated (2026-02-01).

Trends: On the Trends page, you can type a specific year into the search box to find it right away, or use the dropdown menu and Ascending/Descending button to reorder the table. If you only want to see a certain time period, type a starting year in the From box and an ending year in the To box. Clearing either box brings the full list back.

Year detail: Clicking any row in the Trends table opens a separate page just for that year. It displays that year's numbers side by side with the previous year so you can see how things changed. Since 1990 is the earliest year in the file, it does not have a prior year to compare against.

## Data Sources and API

The data comes from DOJ EOIR FOIA case data (February 2026), served through openimmigration.us using two public JSON endpoints:

Overview endpoint: https://www.openimmigration.us/data/stats.json

This file supplies the numbers for the Overview page, including Total Immigration Court Cases, Total Asylum Grants, Total Asylum Denials, Total Removal Orders, Total Voluntary Departures, Total Admin Closures, and the lastUpdated date.

Trends and Year detail endpoint: https://www.openimmigration.us/data/yearly-trends.json

This file supplies the yearly records for the Trends table, the line chart, and the individual year detail pages, listing filed cases, grants, and denials for each year.

I opened both links directly in my browser while building the site and confirmed they are public and do not require an API key or login.

## Third-Party Tools

Bootstrap 5.3.3 (layout and components)

Bootstrap Icons 1.11.3 (icons)

Chart.js 4.4.4 (line chart on the Trends page)

## Challenges and Lessons Learned

While building this project, I ran into a few real problems with file setups, styling, and syncing my code to GitHub, and fixing them taught me a lot about how the pieces fit together.

Early on, my background image would not show up at all because the file was saved as background.jpeg, while my CSS was looking for background.jpg. Once I matched the file extensions, the photo only appeared inside the top header banner until I moved the styling to the body tag so it covered the whole screen. I also had a hard time seeing my changes online at first. Even after saving my work locally, my live github.io site stayed outdated until I got used to staging, committing, and clicking Sync Changes in VS Code, and then doing a hard refresh in my browser to clear the old cached version.

I also made a few copy-and-paste mistakes while putting the pages together. At one point, I accidentally pasted the year detail code into trends.html, which wiped out the Trends page, and a partial paste in trends.js broke the script before it could draw the chart or table. I also realized the year detail link was giving a 'File not found' error simply because I had not created year-detail.html in the folder yet. On top of that, having two copies of the sort and From/To filter controls on the page caused duplicate HTML IDs. I cleaned those up by removing the extra buttons and replacing broken files completely instead of patching small pieces of code.

Finally, I spent time fixing visual and workflow issues. The default grey outline buttons and light helper text were hard to read over the background photo, and deleting the .page-panel rule by accident made my white content box disappear. I brought the white panel back, tweaked the background overlay opacity a few times, switched to darker green text and solid buttons, and replaced the grey placeholder text in the year boxes with real starting values. I also figured out how the live year filter behaves when typing partial numbers or backwards date ranges, and in VS Code, I learned to check only the files I actually changed—closing out of extra 'Working Tree' comparison tabs and leaving my unfinished README unstaged until it was ready to push.

## Credits and AI Disclosure

The background image was generated with Google Gemini ("Nano Banana"). I used it for a class project and kept the credit in this README. Everything else, including the code and layout, is my own work.