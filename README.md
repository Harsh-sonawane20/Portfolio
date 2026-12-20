# Harshal Gangadhar Sonawane — Full Stack .NET Developer Portfolio

A clean, responsive developer portfolio and interactive resume website built for **Harshal Gangadhar Sonawane** (Full Stack .NET Developer), based on a customized **MyResume** Bootstrap 5 layout.

---

## Features

- **Responsive Across All Devices:** Tested for Desktop (`1280×800`), Tablet (`768×1024`), and Mobile (`375×812`) with zero horizontal overflow and a mobile slide-out navigation drawer.
- **Hero Section:**
  - Animated role typing via **Typed.js** (`Full Stack .NET Developer`, `ASP.NET Core & .NET 8 Engineer`, `RESTful Web API Developer`, `SQL Server & React.js Developer`).
  - Direct **View Resume** (opens PDF in a new tab) and **Print / Save PDF** (downloads `Harshal_Sonawane_Resume.pdf`) actions.
  - Quick C# `DeveloperProfile` code summary card and social/contact links.
- **About & Highlights:** Equal-height developer overview card, contact metadata, core stack pills, and highlight cards (`.NET 8`, `HRMS`, `RBAC`, `9.00` M.Sc. CGPA).
- **Technical Skills:** Scroll-triggered animated proficiency bars paired with a balanced **2×2 categorized skills matrix** covering Microsoft .NET, Web & APIs, Database & Security, and Architecture & Practices.
- **Resume Timeline:** Balanced two-column layout showcasing Summary, Education (`M.Sc.`, `BCS`, `HSC`), Core Domain & Tools, and Professional Experience (`JMN Infotech Pvt. Ltd.` and `Softcrowd Technology Pvt. Ltd.`).
- **Interactive Projects Showcase:** Category filter tabs (`All Projects`, `ASP.NET Core & Web API`, `MVC & Database`, `RBAC & Security`) and a **View Details** Bootstrap modal for **Salaga Project**, **Access Control System – Face, Palm & RFID**, and **Library Management System**.
- **Direct Contact Cards:** Symmetrical 4-card grid for **Email**, **Phone**, **LinkedIn**, and **GitHub**, plus location and role availability details.

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (`assets/css/main.css`), [Bootstrap 5.3.3](https://getbootstrap.com/)
- **Icons & Fonts:** [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/), Google Fonts (`Poppins`, `Raleway`, `Roboto`)
- **Interactivity:** Vanilla JavaScript (`assets/js/main.js`), [Typed.js 2.1.0](https://mattboldt.com/demos/typed-js/)

---

## Project Structure

```text
Harshal-Portfolio/
├── index.html                          # Main portfolio page
├── README.md                           # Project documentation
└── assets/
    ├── Harshal_Sonawane_Resume.pdf     # Resume PDF linked to View & Save buttons
    ├── css/
    │   └── main.css                    # Custom responsive styles & theme variables
    └── js/
        └── main.js                     # Navigation drawer, scrollspy, Typed.js, filters & modal
```

---

## Running Locally

1. **Direct Browser Open:**
   Open `index.html` directly in any modern browser.
2. **Local Development Server (Recommended):**
   ```bash
   python -m http.server 8090
   ```
   Then visit `http://localhost:8090/` in your browser.

---

## Deployment

Since this is a static site with no build step required, you can deploy it directly to:
- **GitHub Pages:** Push the `Harshal-Portfolio` files to a repository (e.g., `Harsh-sonawane20.github.io`) and enable **Settings → Pages → Deploy from branch (`main`)**.
- **Netlify / Vercel / Cloudflare Pages:** Drag and drop the `Harshal-Portfolio` folder or connect your GitHub repository with no build command and publish directory `.`.

---

## Customization

- **Update Resume PDF:** Replace `assets/Harshal_Sonawane_Resume.pdf` with a newer file using the same filename (or update the `href` and `download` attributes in `index.html`).
- **Edit Project Modal Content:** Update the `PROJECT_DETAILS` object in `assets/js/main.js` and the matching project cards in `index.html`.
- **Theme Colors:** Adjust `--accent-color`, `--accent-hover`, and surface variables at the top of `assets/css/main.css`.

---

## Contact

- **Email:** `hsonawane902@gmail.com`
- **Phone:** `+91 7020719293`
- **LinkedIn:** [linkedin.com/in/harshal-sonawane-235115299](https://www.linkedin.com/in/harshal-sonawane-235115299/)
- **GitHub:** [github.com/Harsh-sonawane20](https://github.com/Harsh-sonawane20)
