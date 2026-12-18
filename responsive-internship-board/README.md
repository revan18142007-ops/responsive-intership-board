# Responsive Internship Board

A beginner-friendly internship listing interface built with **semantic HTML, responsive CSS and vanilla JavaScript**. No frontend framework is used.

## Features

- Responsive layout for mobile, tablet and desktop.
- Internship cards rendered from reusable JSON data.
- Search by role, company, domain, location or skill.
- Filter listings by domain.
- Empty-results state and data-loading error state.
- Accessible labels, skip link, keyboard-friendly buttons and native details dialog.
- Clear and reset filter actions.
- Fictional sample internship data for demonstration.

## Project structure

```text
responsive-internship-board/
├── index.html
├── style.css
├── script.js
├── data/
│   └── internships.json
├── assets/
│   └── screenshots/
└── README.md
```

## Run locally in VS Code

1. Download or clone this repository.
2. Open the `responsive-internship-board` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The board should open in your browser. Keep `data/internships.json` in its folder so the data request works.

You can also run a local server from the project folder with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Test checklist

- [ ] Search for `Frontend`, `Python`, or a company name.
- [ ] Choose each domain in the filter.
- [ ] Search for a word that does not exist and check the empty state.
- [ ] Click **Clear filters** and **Reset filters**.
- [ ] Open a card's **View details** dialog and close it with the close button or Escape.
- [ ] Use Tab, Shift+Tab, Enter and Space to navigate controls.
- [ ] Test at mobile, tablet and desktop widths using browser developer tools.
- [ ] Refresh the page and confirm the JSON data loads.

## Screenshots

After running the site, capture screenshots of:
1. Desktop page showing the hero and internship cards.
2. Search/filter results.
3. Mobile layout.

Save them in `assets/screenshots/` and add them to this README, for example:

```md
![Desktop preview](assets/screenshots/desktop.png)
![Mobile preview](assets/screenshots/mobile.png)
```

## Deploy with GitHub Pages

1. Push the complete project to a **public** GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.
6. Open the published URL and test the search and filters.

## Important note

All companies and internships in `data/internships.json` are fictional sample records for a student project. They do not represent real vacancies or offers.
