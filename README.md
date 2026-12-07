# NBC 204 – Professional Communication Study Portal

<p align="center">
  <img src="assets/banner.jpg" alt="NBC 204 Professional Communication Study Portal Banner" width="100%" />
</p>

> A free, open-source study portal for **NBC 204 (Professional Communication)**, BCA 2nd Semester, VBSPU. Built with a modern glassmorphism UI, dark mode, interactive quiz, PYQ bank, and copy-paste templates.

![NBC 204 Banner](https://img.shields.io/badge/Subject-NBC%20204-purple) ![Semester](https://img.shields.io/badge/Semester-BCA%202nd%20Sem-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-orange)

---

## 📌 Overview

This portal provides structured, unit-wise notes for the **Professional Communication** course (NBC 204) of the BCA program at **Veer Bahadur Singh Purvanchal University (VBSPU)**. Every topic lives on its own dedicated page, making revision fast and focused.

**Live site:** https://rg100152.github.io/nbc-204-study-portal/

## ✨ Features

- **5 Units, 21 Topics** – Each topic on its own HTML page (no scrolling through giant pages).
- **Glassmorphism UI** – Aura-gradient background, frosted glass cards, smooth animations.
- **Dark / Light Mode** – Toggle with persistence via `localStorage`.
- **Mermaid.js Diagrams** – Communication cycle and process flows rendered as diagrams.
- **Lucide Icons** – Crisp, consistent iconography throughout.
- **Interactive Quiz** – 50 MCQs (10 per unit) with instant feedback and explanations.
- **PYQ Bank** – Previous-year questions tagged by marks (2 / 7.5 / 15).
- **Copy-Paste Templates** – Business letters, resume, reports, proposals, and more.
- **Responsive** – Works on desktop, tablet, and mobile.
- **Free & Open Source** – No paywalls, no ads.

## 📚 Units Covered

| Unit | Title | Topics |
|------|-------|--------|
| 1 | Fundamentals of Communication | 6 |
| 2 | Grammar & Writing Skills | 3 |
| 3 | Professional Correspondence & Reports | 5 |
| 4 | Presentation & Interpersonal Skills | 5 |
| 5 | Essay Writing & Mechanics | 2 |

## 🗂 Project Structure

```
nbc-204-study-portal/
├── index.html              # Home / hero / unit grid
├── unit1.html … unit5.html # Topic index pages per unit
├── topic-1-1.html …        # One file per topic (21 total)
├── templates.html          # Copy-paste templates
├── pyq.html                # Previous-year question bank
├── quiz.html               # Interactive quiz
├── about.html              # Creator & contribution guide
├── favicon.svg             # Site logo / favicon
├── css/
│   └── style.css           # Glassmorphism theme + dark mode
└── js/
    ├── main.js             # Theme toggle + Lucide init
    ├── diagrams.js         # Mermaid.js init
    └── quiz-engine.js      # 50 MCQs + scoring logic
```

## 🛠 Tech Stack

- **HTML5** – Semantic, multi-page structure
- **CSS3** – Custom properties, glassmorphism, responsive layout
- **JavaScript (Vanilla)** – Theme toggle, quiz engine
- **Mermaid.js** – Diagram rendering
- **Lucide Icons** – Icon library
- **Google Fonts** – Poppins & Inter
- **GitHub Pages** – Hosting

## 🚀 Run Locally

No build step required. Just open `index.html` in any modern browser:

```bash
git clone https://github.com/Rg100152/nbc-204-study-portal.git
cd nbc-204-study-portal
# open index.html in your browser
```

Or serve with any static server:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## 🌐 Deploy on GitHub Pages

1. Fork this repository.
2. Go to **Settings → Pages**.
3. Set source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Save – your site will be live at `https://<username>.github.io/nbc-204-study-portal/`.

## 🤝 Contributing

Contributions are welcome – typos, better notes, new diagrams, or additional PYQs.

1. Fork the repo
2. Create a branch: `git checkout -b fix-typo-unit1`
3. Commit: `git commit -m "Fixed typo in Unit 1"`
4. Push: `git push origin fix-typo-unit1`
5. Open a Pull Request

## 👤 Creator

**Raj Gautam** · [@Rg100152](https://github.com/Rg100152)

> *"Education should not be locked behind paywalls. All notes, PYQs, and templates here are free for every BCA student."*

## 📄 License

This project is licensed under the **MIT License** – free to use, modify, and distribute. See `LICENSE` for details.

---

⭐ If this helped you, please **star the repository** – it helps other students find it.