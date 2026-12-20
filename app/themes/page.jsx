"use client";

import "./themes.css";
import { useTheme } from "../components/ThemeProvider.jsx";

const themes = [
  {
    number: "01", name: "Field Journal", type: "EDITORIAL · WARM · HUMAN",
    description: "A confident, magazine-like portfolio that puts the person and her point of view first. Warm paper tones soften the science without losing authority.",
    palette: ["#f2efe7", "#27332e", "#d7664e"], font: "Serif headlines · crisp sans body", className: "field",
    headline: <>Science,<br /><em>with purpose.</em></>,
  },
  {
    number: "02", name: "Clinical Signal", type: "ENTERPRISE · CLEAR · DIGITAL",
    description: "Bright, precise and immediately legible. A strong fit for a global systems career, with blue and teal details that feel modern and quietly technical.",
    palette: ["#f5f8f8", "#11293a", "#168c9c"], font: "Geometric sans · open spacing", className: "clinical",
    headline: <>Clear data.<br /><em>Better decisions.</em></>,
  },
  {
    number: "03", name: "After Hours Lab", type: "EDGY · IMMERSIVE · DIGITAL",
    description: "A deeper, more expressive take on the dark theme: midnight blue, electric lavender and a bright signal color for a sharper, more unconventional edge.",
    palette: ["#111322", "#f2f1fa", "#a594ff"], font: "Bold display sans · mono labels", className: "afterhours",
    headline: <>Quality is<br /><em>a signal.</em></>,
  },
  {
    number: "04", name: "Modern Botanica", type: "CALM · SCIENTIFIC · DISTINCTIVE",
    description: "A fresh, grounded palette inspired by life sciences: soft mineral neutrals, deep evergreen and a restrained citrus accent. Professional with a memorable signature.",
    palette: ["#e9eee4", "#263b32", "#c66c4e"], font: "Refined sans · light editorial touch", className: "botanica",
    headline: <>Grounded in<br /><em>good science.</em></>,
  },
];

function ThemeCard({ theme, currentTheme, chooseTheme }) {
  const isActive = currentTheme === theme.className;
  return <article className={`theme-card ${theme.className}`}>
    <div className="theme-preview" aria-label={`${theme.name} website preview`}>
      <div className="preview-nav"><b>RD<span>.</span></b><div>ABOUT&nbsp;&nbsp; JOURNEY&nbsp;&nbsp; WORK</div><small>LET’S CONNECT ↗</small></div>
      <div className="preview-hero">
        <div className="preview-copy"><span className="preview-eyebrow">CLINICAL DATA / LIFE SCIENCES</span><h3>{theme.headline}</h3><p>Helping global teams make complex work clearer and more reliable.</p><span className="preview-button">DISCOVER HER JOURNEY&nbsp; ↗</span></div>
        <div className="preview-image"><img src="/rimjhim.png" alt="Color portrait of Rimjhim Dasgupta" /><span>RIMJHIM DASGUPTA · KOLKATA</span></div>
      </div>
      <div className="preview-bottom"><span>REGULATED WORK, BUILT TO MOVE.</span><span>01 / 04</span></div>
    </div>
    <div className="theme-info">
      <div className="theme-title-row"><span className="theme-number">{theme.number}</span><h2>{theme.name}</h2></div>
      <div className="theme-type">{theme.type}</div>
      <p>{theme.description}</p>
      <div className="theme-details"><div className="swatches" aria-label="Theme color palette">{theme.palette.map((color, i) => <span key={color} title={color} style={{ backgroundColor: color }} />)}</div><span>{theme.font}</span></div>
      <div className="theme-action">
        <button type="button" aria-pressed={isActive} onClick={() => chooseTheme(theme.className)}>{isActive ? "✓ ACTIVE THEME" : "APPLY THIS THEME ↗"}</button>
        {isActive && <a href="/">VIEW THE WEBSITE ↗</a>}
      </div>
    </div>
  </article>;
}

export default function ThemesPage() {
  const { currentTheme, chooseTheme } = useTheme();
  return <main className="themes-page">
    <header className="themes-nav"><a className="themes-brand" href="/">RD<span>.</span></a><a href="/">← BACK TO PORTFOLIO</a></header>
    <section className="themes-intro">
      <span className="catalogue-label"><i /> VISUAL DIRECTIONS / 2026</span>
      <h1>Same story.<br /><em>Different energy.</em></h1>
      <p>Four thoughtful directions for Rimjhim’s portfolio. Each keeps the focus on her science, systems work and career story, while bringing a different personality to the page.</p>
      <div className="intro-note"><span>01—04</span><span>SELECT A THEME TO APPLY IT · YOUR CHOICE IS SAVED ON THIS DEVICE</span><b>↓</b></div>
    </section>
    <section className="theme-catalogue" aria-label="Website theme options">
      {themes.map(theme => <ThemeCard key={theme.number} theme={theme} currentTheme={currentTheme} chooseTheme={chooseTheme} />)}
    </section>
    <footer className="themes-footer"><span>RIMJHIM DASGUPTA / PORTFOLIO DESIGN</span><a href="/">RETURN TO SITE ↗</a></footer>
  </main>;
}
