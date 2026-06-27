# Muhammad Junaid Munir — Frontend Developer Portfolio

A premium, interactive portfolio website designed to showcase projects, skills, and professional experience. Built with React.js, Vite, Vanilla CSS, and custom WebGL fragment shaders for high-end aesthetics.

---

## 🚀 Key Features

* **WebGL Interactive Background**: A custom WebGL shader background responsive to cursor movements.
* **Modular Mock Data**: Completely decoupled configuration data (`src/data/`) for easy backend integration.
* **Immersive Details Modal**: Dynamic modal overlay built using React Portals to present full project briefs (Features, Stack, Highlights) without layout shifts or stacking context bugs.
* **Technical Arsenal Grid**: High-performance SVG technology cards with custom dynamic glow overlays and hover details.
* **Interactive Timeline**: Responsive chronological overview of professional experience and achievements.
* **Fully Responsive**: Highly optimized styling matching mobile, tablet, and desktop screens.

---

## 🛠️ Tech Stack

* **Core**: React.js 19, Vite 8, JavaScript (ES6+)
* **Styling**: Vanilla CSS, Glassmorphic panels, keyframe micro-animations
* **Graphics**: HTML5 Canvas, WebGL Fragment Shaders
* **Utilities**: React Portals (Modal overlay), Intersection Observer API (Scroll animations)

---

## 📁 Directory Structure

```bash
junaid-portfolio/
├── public/                 # Static assets, logos, and project screenshots
├── src/
│   ├── components/         # UI rendering layer
│   │   ├── icons/          # Modular React SVG components
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ShaderBackground.jsx
│   │   └── Skills.jsx
│   ├── data/               # Configuration data modules
│   │   ├── contact.js
│   │   ├── experience.js
│   │   ├── footer.js
│   │   ├── hero.js
│   │   ├── navigation.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── App.jsx             # Root layout container
│   ├── index.css           # Global design system & theme tokens
│   └── main.jsx            # Application entrypoint
├── package.json
└── README.md
```

---

## 💻 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
* npm (v9.0.0 or higher)

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd junaid-portfolio
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open the address printed in the terminal (usually `http://localhost:5173` or `http://localhost:5174`) in your browser.

4. Build the application for production:
   ```bash
   npm run build
   ```
   The production-ready assets will be generated inside the `/dist` directory.
