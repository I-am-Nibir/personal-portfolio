import { profile } from '../data/portfolio.js';

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        <div>
          <p>
            I am a full stack web developer focused on Python, Django, Django REST
            Framework and React. I enjoy turning an idea into a complete, working
            product: designing the data model, building secure APIs, and creating a
            clean, responsive interface on top.
          </p>
          <p>
            My recent projects include a deployed restaurant management system, a blood
            donor and request platform, a pet adoption platform with a REST API, and
            several React applications — each built, tested and published on GitHub.
          </p>
          <p>
            My career goal is to grow as a full stack developer who can own a product
            end to end, and to keep adding practical AI features to real web
            applications.
          </p>
        </div>
        <dl className="profile-card">
          <div><dt>Name</dt><dd>{profile.name}</dd></div>
          <div><dt>Role</dt><dd>{profile.title}</dd></div>
          <div><dt>Focus</dt><dd>{profile.subtitle}</dd></div>
          <div><dt>Training</dt><dd>{profile.course}</dd></div>
          <div>
            <dt>GitHub</dt>
            <dd><a href={profile.github} target="_blank" rel="noreferrer">github.com/I-am-Nibir</a></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
