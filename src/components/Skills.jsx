import { skillCategories } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      {skillCategories.map((group) => (
        <div key={group.category} className="skill-group">
          <h3>{group.category}</h3>
          <div className="skills-grid">
            {group.skills.map((skill) => (
              <article key={skill.name} className="skill-card">
                <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
                <h4>{skill.name}</h4>
                <div className="progress" role="progressbar" aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100" aria-label={`${skill.name} proficiency`}>
                  <span style={{ width: `${skill.level}%` }} />
                </div>
                <span className="badge">{skill.level}%</span>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
