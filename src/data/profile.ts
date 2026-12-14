type Award = { title: string; organization: string; date: string };

const awards: Award[] = [
  { title: 'Second place, UBCEC Junior Design Competition', organization: 'UBC EUS', date: '2026' },
  { title: 'Dean’s List', organization: 'University of British Columbia', date: '2026' },
  {
    title: 'Provincial Badminton Championship Qualifier',
    organization: 'Archbishop Carney Regional Secondary School',
    date: 'April 2023',
  },
  {
    title: 'Certificate of Distinction, Cayley Mathematics Contest',
    organization: 'Archbishop Carney Regional Secondary School',
    date: 'February 2022',
  },
];

export const profile = {
  name: 'Kevin Wu',
  location: 'Vancouver, BC',
  university: 'University of British Columbia',
  program: 'Bachelor of Applied Science in Computer Engineering',
  graduation: 'Expected May 2029',
  courses: ['Computing Systems I', 'Software Construction I', 'Relativity and Quanta'],
  github: 'isnxnet',
  email: 'kevinwu071010@gmail.com',
  linkedin: 'https://www.linkedin.com/in/xuan-wu-a29697376/',
  resume: '/kevin-wu-resume.pdf',
  experience: [
    {
      organization: 'ACRSS STEM Club',
      role: 'Co-founder and co-leader',
      period: 'October 2024 – June 2025',
      highlights: [
        'Organized weekly physics demonstrations and engineering experiments.',
        'Mentored Grade 9 and 10 students in physics and chemistry and coordinated entries for the Canadian Chemistry Contest.',
      ],
    },
    {
      organization: 'ACRSS Math Club',
      role: 'Leadership team member',
      period: 'October 2024 – June 2025',
      highlights: [
        'Promoted math events and helped students work through problems.',
        'Joined the leadership team in 2024 after three years as a member.',
      ],
    },
  ],
  awards,
  skills: [
    { title: 'Programming', items: ['Python', 'TypeScript', 'Java', 'C', 'C++', 'C#', 'MATLAB', 'RISC-V assembly'] },
    { title: 'Digital systems', items: ['SystemVerilog', 'FPGA design and debugging', 'Quartus Prime', 'QuestaSim'] },
    { title: 'Hardware labs', items: ['Oscilloscopes', 'signal generators', 'SMD soldering', 'circuit testing and measurement'] },
    { title: 'Software and design', items: ['PySide6', 'OpenCV', 'Unity', 'Fusion 360', 'Git'] },
    { title: 'Research', items: ['Quantitative text analysis', 'computational modelling', 'data collection and analysis'] },
  ],
};

export const githubUrl = `https://github.com/${profile.github}`;
