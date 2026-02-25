export interface Project {
  id: string;
  title: string;
  category: 'Web Design' | 'Branding' | 'Photography';
  image: string;
  description: string;
  client: string;
  year: string;
  role: string;
  challenge: string;
  solution: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Minimalist Workspace',
    category: 'Web Design',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/web-design-1-5753f87c-1772000166188.webp',
    description: 'A clean, distraction-free workspace for modern professionals.',
    client: 'ZenTech Solutions',
    year: '2023',
    role: 'Lead UI/UX Designer',
    challenge: 'Designing a dashboard that reduces cognitive load while providing complex data insights.',
    solution: 'Implemented a modular card system with whitespace optimization and contextual menus.'
  },
  {
    id: '2',
    title: 'Azure Identity',
    category: 'Branding',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/branding-1-799687be-1772000171059.webp',
    description: 'Corporate rebranding for a global cloud service provider.',
    client: 'Azure Corp',
    year: '2023',
    role: 'Creative Director',
    challenge: 'The brand needed to feel both enterprise-ready and approachable for developers.',
    solution: 'Used a deep blue palette with silver accents and custom typography that balances strength and fluidity.'
  },
  {
    id: '3',
    title: 'Geometric Echoes',
    category: 'Photography',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/photography-1-0111f598-1772000165795.webp',
    description: 'An exploration of architectural symmetry and shadow play.',
    client: 'Urban Arts Review',
    year: '2024',
    role: 'Photographer',
    challenge: 'Capturing the interplay between artificial lighting and brutalist structures at midnight.',
    solution: 'Long-exposure photography combined with high-contrast editing to emphasize structural lines.'
  },
  {
    id: '4',
    title: 'Neon Pulse App',
    category: 'Web Design',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/web-design-2-f6aeea4f-1772000166702.webp',
    description: 'Futuristic mobile application for urban navigation.',
    client: 'Pulse Mobility',
    year: '2024',
    role: 'Product Designer',
    challenge: 'Creating a high-visibility interface for night-time urban exploration.',
    solution: 'A dark-mode first UI with neon accent markers that guide users without overwhelming their vision.'
  },
  {
    id: '5',
    title: 'Silk & Stone',
    category: 'Branding',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/branding-2-e285c8ea-1772000166505.webp',
    description: 'Premium packaging design for an artisanal organic skincare line.',
    client: 'Lumière Organics',
    year: '2023',
    role: 'Visual Designer',
    challenge: 'Communicating luxury and organic origins simultaneously on small-scale packaging.',
    solution: 'Embossed minimalist typography on recycled tactile paper with gold foil detailing.'
  },
  {
    id: '6',
    title: 'Midnight Streets',
    category: 'Photography',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/aa3f40e4-0228-424b-9974-ec5890e13e88/photography-2-b90e2ffc-1772000166375.webp',
    description: 'Documenting the vibrant night life of Tokyo through a cinematic lens.',
    client: 'Vogue Japan',
    year: '2024',
    role: 'Documentary Photographer',
    challenge: 'Capturing candid moments in low-light environments without losing detail.',
    solution: 'Utilized prime lenses and high ISO performance to freeze time amidst the city glow.'
  }
];

export const awards = [
  { year: '2024', title: 'Site of the Day', organization: 'Awwwards', project: 'Neon Pulse' },
  { year: '2023', title: 'Best Visual Design', organization: 'Behance', project: 'Azure Identity' },
  { year: '2023', title: 'Creative Excellence', organization: 'FWA', project: 'Minimalist Workspace' },
  { year: '2022', title: 'Photographer of the Year', organization: 'National Geographic', project: 'Urban Echoes' }
];

export const testimonials = [
  {
    text: "Working with this team was a game-changer for our brand. They didn't just design a website; they created an experience that our customers love.",
    author: "Sarah Jenkins",
    role: "CEO, ZenTech Solutions"
  },
  {
    text: "The level of detail and artistic vision brought to our identity was astounding. Highly recommended for anyone seeking world-class design.",
    author: "Marcus Thorne",
    role: "Creative Lead, Azure Corp"
  }
];