import { Feature, Program, FAQ, Testimonial, Company } from '@/types';

export const TRUSTED_COMPANIES: Company[] = [
  { id: '1', name: 'Google', logo: 'https://picsum.photos/seed/google/200/100' },
  { id: '2', name: 'Microsoft', logo: 'https://picsum.photos/seed/microsoft/200/100' },
  { id: '3', name: 'Amazon', logo: 'https://picsum.photos/seed/amazon/200/100' },
  { id: '4', name: 'Meta', logo: 'https://picsum.photos/seed/meta/200/100' },
  { id: '5', name: 'Netflix', logo: 'https://picsum.photos/seed/netflix/200/100' },
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Customized Curriculum',
    description: 'Tailored learning paths designed to align with your organization\'s specific goals and technical stack.',
    icon: 'BookOpen',
  },
  {
    id: 'f2',
    title: 'Expert Instructors',
    description: 'Learn from industry veterans with hands-on experience at top global technology companies.',
    icon: 'Users',
  },
  {
    id: 'f3',
    title: 'Hands-on Projects',
    description: 'Practical, project-based learning that ensures your team can apply skills immediately to real-world problems.',
    icon: 'Code',
  },
  {
    id: 'f4',
    title: 'Progress Tracking',
    description: 'Comprehensive dashboard to monitor your team\'s learning progress, engagement, and skill acquisition.',
    icon: 'LineChart',
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'p1',
    title: 'Data Science & Analytics',
    category: 'Data',
    duration: '12 Weeks',
    format: 'Hybrid',
  },
  {
    id: 'p2',
    title: 'Artificial Intelligence & ML',
    category: 'AI',
    duration: '16 Weeks',
    format: 'Online',
  },
  {
    id: 'p3',
    title: 'Product Management',
    category: 'Management',
    duration: '8 Weeks',
    format: 'In-person',
  },
  {
    id: 'p4',
    title: 'Full Stack Development',
    category: 'Engineering',
    duration: '24 Weeks',
    format: 'Hybrid',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechInnovate',
    content: 'Accredian Enterprise transformed our engineering team. The AI and ML program was exactly what we needed to launch our new product line ahead of schedule.',
    image: 'https://picsum.photos/seed/sarah/150/150',
  },
  {
    id: 't2',
    name: 'Michael Rodriguez',
    role: 'VP of Product',
    company: 'GlobalSolutions',
    content: 'The Product Management curriculum is world-class. It helped our PMs bridge the gap between business requirements and technical execution flawlessly.',
    image: 'https://picsum.photos/seed/michael/150/150',
  },
  {
    id: 't3',
    name: 'Emily Watson',
    role: 'Head of Data',
    company: 'FinServe Data',
    content: 'We saw a 40% increase in productivity after our team completed the Data Science program. The instructors are top-notch practitioners.',
    image: 'https://picsum.photos/seed/emily/150/150',
  },
];

export const FAQS: FAQ[] = [
  {
    id: 'faq1',
    question: 'How customizable are the programs?',
    answer: 'Our programs are highly customizable. We work closely with your leadership team to understand your specific tech stack, business goals, and current skill gaps to tailor the curriculum accordingly.',
  },
  {
    id: 'faq2',
    question: 'What is the typical cohort size?',
    answer: 'We recommend cohort sizes between 15 to 30 employees to ensure highly interactive sessions and personalized attention from our instructors.',
  },
  {
    id: 'faq3',
    question: 'Do you offer post-program support?',
    answer: 'Yes, all our enterprise programs include 3 months of post-program mentoring and access to our alumni network and resource library.',
  },
  {
    id: 'faq4',
    question: 'How do you measure ROI?',
    answer: 'We establish baseline metrics before the program begins and track progress through hands-on project completion, skill assessments, and manager feedback surveys post-completion.',
  },
];
