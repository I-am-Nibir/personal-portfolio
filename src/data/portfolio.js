export const profile = {
  name: 'Arifur Rahaman',
  initials: 'AR',
  title: 'Full Stack Web Developer',
  subtitle: 'Python · Django · React · AI',
  intro:
    'I build complete web applications with Python, Django, Django REST Framework and React — from database models and REST APIs to responsive, interactive frontends.',
  github: 'https://github.com/I-am-Nibir',
  course: 'Full Stack Web Development with Python, Django, React & AI — Ostad, Batch 10',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5', icon: '</>', level: 90 },
      { name: 'CSS3', icon: '#', level: 85 },
      { name: 'JavaScript', icon: 'JS', level: 85 },
      { name: 'React.js', icon: '⚛', level: 82 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Python', icon: 'Py', level: 88 },
      { name: 'Django', icon: 'Dj', level: 86 },
      { name: 'Django REST Framework', icon: 'API', level: 84 },
      { name: 'REST APIs', icon: '{}', level: 85 },
    ],
  },
  {
    category: 'Tools & Database',
    skills: [
      { name: 'Git & GitHub', icon: 'Git', level: 85 },
      { name: 'SQLite / SQL', icon: 'DB', level: 80 },
      { name: 'Bootstrap', icon: 'B', level: 82 },
      { name: 'AI Integration', icon: 'AI', level: 75 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Restaurant Management System',
    description:
      'Full-stack restaurant platform with role-based access, menu and table management, cart, orders, billing and an admin dashboard. Deployed live with a Django REST API backend.',
    image: '/projects/restaurant.png',
    technologies: ['Django', 'DRF', 'React', 'REST API'],
    filterTags: ['React', 'Django', 'REST API'],
    liveUrl: 'https://restaurant-management-system-rho-two.vercel.app',
    githubUrl: 'https://github.com/I-am-Nibir/restaurant-management-system',
  },
  {
    id: 2,
    title: 'Blood Donate & Request System',
    description:
      'Django application where users register as blood donors, create blood requests, and find suitable donors by blood group and location, with dashboards and ownership-protected CRUD.',
    image: '/projects/blood.png',
    technologies: ['Django', 'Python', 'Bootstrap', 'SQLite'],
    filterTags: ['Django', 'Python'],
    liveUrl: null,
    githubUrl: 'https://github.com/I-am-Nibir/blood-donate-request-system',
  },
  {
    id: 3,
    title: 'Pet Adoption & Rescue Platform',
    description:
      'Browse pets, submit adoption requests and manage approvals — built both as a Django template website and a DRF REST API with business rules for duplicate and adopted-pet requests.',
    image: '/projects/pet.png',
    technologies: ['Django', 'DRF', 'Bootstrap', 'REST API'],
    filterTags: ['Django', 'REST API'],
    liveUrl: null,
    githubUrl: 'https://github.com/I-am-Nibir/pet-adoption-platform',
  },
  {
    id: 4,
    title: 'Mini E-commerce REST API',
    description:
      'DRF API with category and product CRUD, filtering, searching, ordering, pagination, token authentication, user-specific orders, reviews and stock validation.',
    image: '/projects/api.png',
    technologies: ['DRF', 'Python', 'REST API'],
    filterTags: ['REST API', 'Python'],
    liveUrl: null,
    githubUrl: 'https://github.com/I-am-Nibir/mini-ecommerce-rest-api',
  },
  {
    id: 5,
    title: 'Student Task Manager',
    description:
      'React task manager with add, edit, complete and delete, filtering, search, statistics, form validation and localStorage persistence, built from reusable components.',
    image: '/projects/task.png',
    technologies: ['React', 'JavaScript', 'CSS'],
    filterTags: ['React', 'JavaScript'],
    liveUrl: null,
    githubUrl: 'https://github.com/I-am-Nibir/student-task-manager',
  },
];

export const projectFilters = ['All', 'React', 'Django', 'REST API', 'Python', 'JavaScript'];
