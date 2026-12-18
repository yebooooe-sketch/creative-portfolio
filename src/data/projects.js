export const projects = [
  {
    slug: 'visual-playground',
    number: '01',
    title: 'Visual Playground',
    category: 'Art Direction · Digital',
    year: '2025',
    description: 'An experimental visual identity exploring playful forms, bold typography, and unexpected color combinations.',
    color: 'lavender',
    cover: '/images/projects/visual-playground.jpg',
    tags: ['Art Direction', 'Identity', 'Digital Design'],
  },
  {
    slug: 'soft-objects',
    number: '02',
    title: 'Soft Objects',
    category: 'Branding · Campaign',
    year: '2025',
    description: 'A warm and tactile brand world for everyday objects, built around simplicity and thoughtful details.',
    color: 'peach',
    cover: '/images/projects/soft-objects.jpg',
    tags: ['Branding', 'Campaign', 'Packaging'],
  },
  {
    slug: 'open-studio',
    number: '03',
    title: 'Open Studio',
    category: 'Web Design · Development',
    year: '2024',
    description: 'A digital home for a creative community, balancing an editorial layout with an intuitive experience.',
    color: 'sage',
    cover: '/images/projects/open-studio.jpg',
    tags: ['Web Design', 'Development', 'Creative Direction'],
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
