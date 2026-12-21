# Peter Gain — Personal Portfolio

**Cyber Security Analyst | Developer | Photographer | Graphic Designer**

> *"Laziness is a state of mind not inability to do work"*

A responsive, dark-themed personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, powered by a dynamic **`portfolio.json`** data layer so projects, education, career milestones, skills, and footer metadata can be updated without editing markup.

---

## Key Features

- **JSON-Driven Content Management (`portfolio.json`):** Dynamically populates **Projects**, **Education**, **Career**, **Skills**, and **Footer** copyright details via `fetch()` in `pfscripts.js`.
- **Balanced Two-Column Bento Layout:** Pairs a sticky left profile and contact sidebar (`350px`) with a compact multi-card right grid to minimize scrolling on desktop while stacking cleanly on tablets and phones.
- **Responsive Fixed Navigation:** Includes a fixed top navigation bar that collapses into an animated three-line hamburger menu (`☰` → `✕`) on screens `900px` and narrower.
- **Direct Recruiter Actions:** One-click **Hire Me** email trigger (`petergain6@gmail.com`) and **Download CV** button (`Peter-Cv.pdf`).
- **Custom Dark Theme Palette:**
  - Primary Background: `rgb(14, 31, 31)`
  - Card & Sidebar Surface: `#132629`
  - Navigation Bar: `#0c1e1c`
  - Primary Accent: `#5EC4B5`
  - Timeline Highlights: `gold` & `orange`

---

## Featured Technical Projects

| Project | Description | Live Demo |
| :--- | :--- | :--- |
| **InspectPhishing** | Client-side URL and QR code ("quishing") phishing triage scanner featuring heuristic risk scoring, Punycode homograph detection, safe URL defanging, and CSV log exports. | [Launch InspectPhishing](https://peterthamu.github.io/InspectPhishing/index.html) |
| **Hash Lab** | Interactive cryptographic hash generator and data integrity verification utility. | [Launch Hash Lab](https://peterthamu.github.io/HashLab/index.html) |

---

## Project Structure

```text
├── Portfolio/
│   ├── index.html        # Semantic layout and dynamic target containers
│   ├── mystyles.css      # Responsive grid, dark theme variables, and mobile menu styles
│   ├── pfscripts.js      # JSON data loader, DOM renderer, and mobile navbar toggle
│   └── portfolio.json    # Centralized content store (projects, education, career, skills, footer)
├── Images/
│   └── pp1.jpg           # Profile portrait
└── Files/
    └── Peter-Cv.pdf      # Downloadable curriculum vitae
```

---

## Updating Portfolio Content

To add a new project, degree, role, or skill, edit **`portfolio.json`** directly—no changes to `index.html` or `mystyles.css` are required:

```json
{
  "period": "2023 - Present",
  "degree": "Bachelor of Engineering",
  "certificate": "BE Certificate in IT",
  "school": "SAL College of Engineering, GTU",
  "color": "orange"
}
```

- Set `"year": "auto"` inside the `"footer"` object to keep the copyright year synchronized automatically.
- Ensure valid JSON formatting (double quotes for all keys/strings and no trailing comma after the final item in an array).

---

## Running Locally & Deployment

1. **Local Preview:** Because `pfscripts.js` uses `fetch("portfolio.json")`, open the project using a local HTTP server such as the **Live Server** extension in VS Code rather than opening `index.html` directly via `file://`.
2. **GitHub Pages:** Push updates to your `peterthamu` GitHub repository and hard-refresh (`Ctrl + Shift + R`) to clear cached JSON responses.

---

## Contact

- **Email:** [petergain6@gmail.com](mailto:petergain6@gmail.com)
- **LinkedIn:** [Peter Gain Thamu Amor](https://www.linkedin.com/in/peter-gain-thamu-amor-3a395a11b/)

---

&copy; 2026 Peter Gain. All Rights Reserved.