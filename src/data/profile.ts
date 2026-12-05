export const profile: {
  name: string;
  program: string;
  university: string;
  github: string;
  email?: string;
  socials?: { label: string; url: string }[];
  resume: { href: string; placeholder: boolean };
  researchInterests: { title: string; description: string }[];
  researchExperience: { title: string; description: string }[];
  skills: { title: string; description: string }[];
  skillsNote?: string;
} = {
  name: 'Kevin Wu',
  program: 'Computer Engineering undergraduate',
  university: 'University of British Columbia',
  github: 'isnxnet',
  resume: { href: '/kevin-wu-resume.pdf', placeholder: true },
  researchInterests: [
    { title: 'Photonics and sensing', description: 'How light can be used to observe and measure physical systems.' },
    { title: 'Semiconductor devices', description: 'How material properties and device structure shape electrical behavior.' },
    { title: 'Experimental engineering', description: 'Where applied physics, electronics, and hands-on experimentation meet.' },
  ],
  researchExperience: [],
  skills: [
    { title: 'Digital systems', description: 'Digital systems coursework' },
    { title: 'Hardware', description: 'Hardware laboratory coursework' },
  ],
  skillsNote: 'Tools and technical methods to be added.',
};

export const githubUrl = `https://github.com/${profile.github}`;
