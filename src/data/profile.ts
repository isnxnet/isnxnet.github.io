type Award = { title: string; organization: string; date: string; detail?: string };

const awards: Award[] = [
  { title: 'Second place, UBCEC Junior Design Competition', organization: 'UBC EUS', date: '2026' },
  { title: 'Dean’s List', organization: 'University of British Columbia', date: '2026' },
  {
    title: 'Provincial Badminton Championship Qualifier',
    organization: 'Archbishop Carney Regional Secondary School',
    date: 'April 2023',
    detail: 'Qualified with the school badminton team for the BC School Sports Provincial Championships after the VSSAA league season.',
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
  engineeringInterests: ['Experimental engineering', 'Electronics and hardware', 'Photonics and sensing', 'Semiconductor devices', 'Creative technology'],
  activities: ['Photography and digital imaging', 'Digital illustration and visual design', 'Software and game development', 'Badminton, former competitive secondary school team member'],
  experience: [
    {
      organization: 'ACRSS STEM Club',
      role: 'Co-founder and co-leader',
      period: 'October 2024 – June 2025',
      location: 'Port Coquitlam, BC',
      highlights: [
        'Organized weekly STEM activities, physics demonstrations, and hands-on engineering experiments.',
        'Coordinated participation in science competitions, including the Canadian Chemistry Contest, and mentored Grade 9 and 10 students in physics and chemistry.',
      ],
    },
    {
      organization: 'ACRSS Math Club',
      role: 'Leadership team member',
      period: 'October 2024 – June 2025',
      location: 'Port Coquitlam, BC',
      highlights: [
        'Managed publicity for mathematics events and helped peers with problem solving.',
        'Joined the club in 2021 and became a leadership team member in 2024.',
      ],
    },
  ],
  awards,
  skills: [
    { title: 'Programming languages', items: ['Java', 'Python', 'C', 'C#', 'MATLAB', 'RISC-V assembly'] },
    { title: 'Digital systems and electronics', items: ['SystemVerilog', 'FPGA development', 'Digital circuit design', 'Hardware–software integration', 'Hardware testing and debugging'] },
    { title: 'Hardware labs and prototyping', items: ['Hardware laboratory coursework', 'Oscilloscopes', 'Signal generators', 'SMD soldering', 'Experimental measurement'] },
    { title: 'Engineering and development tools', items: ['Quartus Prime', 'QuestaSim', 'Fusion 360', 'Unity', 'Git and GitHub'] },
    { title: 'Research and analysis', items: ['Quantitative research', 'Computational modelling', 'Data collection and analysis'] },
  ],
};

export const githubUrl = `https://github.com/${profile.github}`;
