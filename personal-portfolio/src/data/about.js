import photoPlaceholder from '../assets/images/about-placeholder.svg';

// Placeholder biography. Organisations and institutions are deliberately fictional.
export const about = {
  summary: 'Placeholder: I build the server side of web products, from the data model to the deployment notes.',
  story: [
    'Placeholder story. I like problems where the interesting part is behind the screen: how data moves, where it can fail, and how people find out when it does.',
    'My approach is to write the contract first, keep services small, and document decisions while they are still fresh.',
  ],
  education: [
    {
      institution: 'Demo Institute of Technology',
      program: 'Information Systems',
      start: '2022-09',
      end: null,
      summary: 'Placeholder: software engineering, databases and distributed systems.',
    },
  ],
  experience: [
    {
      organization: 'Example Studio',
      role: 'Backend Developer Intern',
      start: '2025-02',
      end: null,
      summary: 'Placeholder: built internal APIs and background jobs.',
    },
    {
      organization: 'Sample Labs',
      role: 'Freelance Web Developer',
      start: '2024-03',
      end: '2025-01',
      summary: 'Placeholder: delivered small web applications for local clients.',
    },
  ],
  services: [
    { title: 'API design', description: 'Clear contracts, predictable errors and documentation people can use.' },
    { title: 'Realtime systems', description: 'Events, queues and live updates that degrade gracefully.' },
    { title: 'Data modelling', description: 'Schemas that match the domain and survive change.' },
  ],
  skills: [
    {
      group: 'Languages',
      items: [
        { name: 'PHP', projectSlugs: ['relay', 'ledgerly'] },
        { name: 'JavaScript', projectSlugs: ['stockline', 'queuewell'] },
      ],
    },
    {
      group: 'Data',
      items: [
        { name: 'PostgreSQL', projectSlugs: ['stockline', 'ledgerly'] },
        { name: 'Redis', projectSlugs: ['relay', 'queuewell'] },
      ],
    },
    {
      group: 'Operations',
      items: [{ name: 'Docker', projectSlugs: ['queuewell', 'beacon'] }],
    },
  ],
  // Replace with a real photograph other than the hero portrait; any proportion works.
  photos: [{ src: photoPlaceholder, alt: 'Placeholder for a second photograph', width: 1200, height: 1500 }],
};
