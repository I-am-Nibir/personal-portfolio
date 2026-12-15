import { profile, projects, skillCategories } from '../data/portfolio.js';

// Generates a plain-text CV from the same data shown on the page and
// downloads it as a file — no external service needed.
export function downloadCv() {
  const lines = [
    profile.name.toUpperCase(),
    `${profile.title} (${profile.subtitle})`,
    `GitHub: ${profile.github}`,
    '',
    'PROFILE',
    profile.intro,
    '',
    'TRAINING',
    profile.course,
    '',
    'SKILLS',
    ...skillCategories.map(
      (group) => `${group.category}: ${group.skills.map((s) => s.name).join(', ')}`,
    ),
    '',
    'PROJECTS',
    ...projects.flatMap((p) => [
      `- ${p.title} (${p.technologies.join(', ')})`,
      `  ${p.description}`,
      `  GitHub: ${p.githubUrl}`,
      ...(p.liveUrl ? [`  Live: ${p.liveUrl}`] : []),
    ]),
    '',
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Arifur-Rahaman-CV.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
