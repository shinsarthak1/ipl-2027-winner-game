# IPL 2027 Team Winner

A colorful, interactive IPL team selector built with HTML, CSS, and vanilla JavaScript.

Click the **Change!** button to randomly reveal a team, its full name, captain, trophy count, and team-inspired gradient.

## Features

- Random IPL team selection
- Team abbreviation display
- Full team name
- Current/selected captain details
- IPL trophy count
- Unique two-color team gradients
- Responsive and clean card-based interface
- Built without frameworks or dependencies

## Screenshots

> Add a screenshot of the project here after opening it in a browser.

```md
<img width="3002" height="1726" alt="image" src="https://github.com/user-attachments/assets/8af23ff6-af87-4450-9d8b-0e453faa69d8" />

```

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Layout, gradients, and styling |
| JavaScript | Random selection and DOM updates |

## Project Structure

```text
IPL-2027-Winner-Game/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Getting Started

### Prerequisites

You only need:

- A modern web browser
- Optional: Visual Studio Code
- Optional: Live Server extension for VS Code

### Run Locally

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Click **Change!** to randomly select an IPL team.

To use Live Server in VS Code:

1. Install the **Live Server** extension.
2. Open this project folder.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

## How It Works

The JavaScript array stores team details including:

- Abbreviation
- Full name
- Captain
- Trophy count
- Primary and secondary colors

When the button is clicked, JavaScript uses `Math.random()` and `Math.floor()` to select an item from the array. It then updates the page and applies a gradient to the team card.

## Upload to GitHub

### 1. Create a GitHub Repository

1. Sign in to [GitHub](https://github.com).
2. Click **+** in the top-right corner.
3. Select **New repository**.
4. Enter a repository name, such as `ipl-team-selector`.
5. Add an optional description.
6. Choose **Public** or **Private**.
7. Do not initialize with a README if this repository already exists locally.
8. Click **Create repository**.

### 2. Open a Terminal

Open Terminal or VS Code, then navigate to the repository:

```bash
cd "/Users/sarthakpramodshinde/SDE/Sheryians"
```

### 3. Initialize Git

Skip this step if Git has already been initialized:

```bash
git init
```

### 4. Stage the Project

Stage the Lecture 43 project:

```bash
git add "Cohort 2 /Front-End/Lecture 43"
```

Or stage all repository changes:

```bash
git add .
```

Review the files that will be committed:

```bash
git status
```

### 5. Commit the Project

```bash
git commit -m "Add IPL team winner selector"
```

### 6. Connect the GitHub Repository

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your GitHub details:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Check the remote:

```bash
git remote -v
```

If a remote already exists, update it instead:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 7. Push the Project

Rename the local branch if needed:

```bash
git branch -M main
```

Push to GitHub:

```bash
git push -u origin main
```

Afterward, refresh your GitHub repository to see the project.

## GitHub Pages

You can host this project for free with GitHub Pages:

1. Open the repository on GitHub.
2. Select **Settings**.
3. Select **Pages** under **Code and automation**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder.
6. Click **Save**.
7. Wait a few minutes and open the Pages URL shown in Settings.

If the project is inside `Cohort 2/Front-End/Lecture 43`, GitHub Pages will use:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/Cohort%202%20/Front-End/Lecture%2043/
```

## Future Improvements

- Add team logos
- Add player photos
- Add team win history
- Add animation effects
- Add filtering or searching
- Make the interface fully mobile optimized

## Author

Created by **Sarthak Pramod Shinde** as part of the Sheryians Cohort 2 Front-End learning journey.

## License

This project is for learning purposes.
