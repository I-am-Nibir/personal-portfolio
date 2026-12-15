import { profile } from '../data/portfolio.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p className="footer-name">{profile.name}</p>
      <p>{profile.title} — {profile.subtitle}</p>
      <nav className="social-links" aria-label="Social links">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href="#contact">Contact</a>
        <a href="#projects">Projects</a>
      </nav>
      <p>© {year} {profile.name}. All rights reserved.</p>
    </footer>
  );
}
