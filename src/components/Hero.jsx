import { profile } from '../data/portfolio.js';
import { downloadCv } from '../utils/cv.js';

export default function Hero() {
  return (
    <section id="home" className="section hero">
      <div className="hero-text">
        <p className="eyebrow">Hello, I am</p>
        <h1>{profile.name}</h1>
        <h2>{profile.title}</h2>
        <p className="hero-subtitle">{profile.subtitle}</p>
        <p>{profile.intro}</p>
        <div className="hero-buttons">
          <a className="button primary" href="#projects">View Projects</a>
          <a className="button" href="#contact">Contact Me</a>
          <button type="button" className="button" onClick={downloadCv}>Download CV</button>
        </div>
      </div>
      <div className="avatar" role="img" aria-label={`Avatar with initials ${profile.initials} for ${profile.name}`}>
        <span>{profile.initials}</span>
      </div>
    </section>
  );
}
