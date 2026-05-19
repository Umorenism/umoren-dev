import { 
  FiCpu, FiLayers, FiLayout, FiDatabase, FiSmartphone, FiGlobe,
  FiGithub, FiLinkedin, FiTwitter, FiArrowUpRight, FiCommand 
} from 'react-icons/fi';
import { 
  SiReact, SiNextdotjs, SiTailwindcss, SiRedux, 
  SiFramer, SiFirebase, SiJavascript, SiGit 
} from 'react-icons/si';

export const navigationLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export const stats = [
  { value: '8+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Delivered' },
  { value: '99%', label: 'Success Rate' },
  { value: '500K+', label: 'Lines of Code written' },
];

export const techStack = [
  { name: 'React', icon: SiReact, color: 'text-blue-400' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'text-white' },
  { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
  { name: 'Redux / Zustand', icon: SiRedux, color: 'text-purple-500' },
  { name: 'Framer Motion', icon: SiFramer, color: 'text-pink-500' },
  { name: 'Firebase', icon: SiFirebase, color: 'text-amber-500' },
  { name: 'Git & GitHub', icon: SiGit, color: 'text-orange-500' },
];

export const experiences = [
  {
    role: 'Senior Frontend Engineer',
    company: 'Nexus Fintech Corp',
    duration: '2023 - Present',
    description: 'Spearheaded migration of legacy dashboards to Next.js, achieving a 45% increase in core web vitals and real-time ledger sync speeds.',
    tags: ['Next.js', 'Zustand', 'WebSockets', 'Tailwind']
  },
  {
    role: 'Lead UI Developer',
    company: 'Stellar Labs (SaaS SaaS)',
    duration: '2021 - 2023',
    description: 'Designed and engineered an enterprise-tier internal component UI kit optimized for accessibility, cross-platform performance, and visual consistency.',
    tags: ['React JSX', 'Framer Motion', 'Storybook', 'CI/CD']
  },
  {
    role: 'Frontend Engineer',
    company: 'Quantum Web3 Matrix',
    duration: '2019 - 2021',
    description: 'Built scalable analytics architectures for decentralized high-throughput DeFi landing platforms and interactive swap systems.',
    tags: ['React', 'Redux Toolkit', 'Ethers.js', 'Tailwind']
  }
];

// export const projects = [
//   {
//     title: 'Aura Fintech Hub',
//     description: 'A Next-gen real-time financial tracking application integrated with live analytics graphs, secure ledger frameworks, and institutional data pipelines.',
//     image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
//     tags: ['Next.js', 'TailwindCSS', 'Zustand', 'Recharts'],
//     live: '#',
//     github: '#'
//   },
//   {
//     title: 'DeFi Matrix Swap',
//     description: 'High-fidelity non-custodial decentralized web UI optimizing liquidity pools, yield aggregations, and ultra-smooth transaction states.',
//     image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
//     tags: ['React', 'Framer Motion', 'Tailwind', 'Web3'],
//     live: '#',
//     github: '#'
//   },
//   {
//     title: 'Nebula AI Platform',
//     description: 'A premium luxury SaaS landing interface complete with dynamic scroll-driven matrix grids, floating interactive cards, and complex layouts.',
//     image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
//     tags: ['React JSX', 'Tailwind CSS', 'Framer Motion'],
//     live: '#',
//     github: '#'
//   }
// ];





export const projects = [
  {
    title: 'Velox Capital Market AI',
    description: 'A premium fintech platform integrated with an algorithmic trading dashboard, package selectors, a trading academy, and a high-performance multi-tier MLM rebate distribution engine.',
    image: 'https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=800&q=80',
    tags: ['React JSX', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Framer Motion'],
    live: '#',
    github: '#'
  },
  {
    title: 'QueensPlate Food Platform',
    description: 'A full-stack multi-tenant food delivery and restaurant management ecosystem featuring dynamic interactive menus, location mapping, and a dedicated superadmin control layout.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['React JSX', 'REST APIs', 'Redux Toolkit', 'Tailwind CSS'],
    live: '#',
    github: '#'
  },
  {
    title: 'DealDrive Technology',
    description: 'An enterprise SaaS automobile logistics and marketplace solution featuring real-time tracking pipelines, structured dynamic parameters, and predictive valuation matrix modules.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'Zustand', 'Tailwind CSS', 'Node.js Security'],
    live: '#',
    github: '#'
  },
  {
    title: 'DeeMailer SaaS Engine',
    description: 'An automated high-throughput email distribution client featuring responsive markup editors, subscriber segment nodes, bounce-rate graphs, and secure credential handling.',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80',
    tags: ['React JSX', 'Express', 'Tailwind CSS', 'REST API Integration'],
    live: '#',
    github: '#'
  },
  {
    title: 'Numbers Crypto Suite',
    description: 'An institutional-grade crypto analytics dashboard delivering live asset ticker feeds, volume flow metrics, wallet validation checks, and secure deposit/withdrawal verification structures.',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'WebSockets', 'Recharts', 'Tailwind CSS'],
    live: '#',
    github: '#'
  },
  {
    title: 'Give A Meal NGO Hub',
    description: 'A philanthropic web ecosystem optimizing tracking systems for food charity distributions, transparent donation gateway nodes, and interactive regional volunteer tracking pipelines.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
    tags: ['React JSX', 'Context API', 'Framer Motion', 'Tailwind CSS'],
    live: '#',
    github: '#'
  },
  {
    title: 'Aura Fintech Hub',
    description: 'A real-time financial tracking application integrated with live analytics graphs, secure ledger frameworks, and institutional data pipelines.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'TailwindCSS', 'Zustand', 'Recharts'],
    live: '#',
    github: '#'
  },
  {
    title: 'Nebula AI Platform',
    description: 'A premium luxury SaaS landing interface complete with dynamic scroll-driven matrix grids, floating interactive cards, and complex layouts.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tags: ['React JSX', 'Tailwind CSS', 'Framer Motion'],
    live: '#',
    github: '#'
  }
];

export const services = [
  { title: 'Frontend Architecture', description: 'Crafting robust, scale-ready corporate web apps with structural design patterns.', icon: FiCpu },
  { title: 'UI/UX Interactive Dev', description: 'Translating production concepts into high-fidelity web layers using premium motion paths.', icon: FiLayout },
  { title: 'SaaS Dashboard Dev', description: 'Engineering real-time metrics dashboards designed for multi-tenant data parsing.', icon: FiLayers },
  { title: 'Performance Engineering', description: 'Optimizing rendering strategies, bundle weights, asset caching pipelines, and Vitals.', icon: FiCommand },
];

export const processSteps = [
  { phase: '01', title: 'Deep Discovery', desc: 'Analyzing design spec details, system data contracts, and UX parameters.' },
  { phase: '02', title: 'Architecture Crafting', desc: 'Structuring system states, styling guidelines, and reusable layout shells.' },
  { phase: '03', title: 'Production Engineering', desc: 'Developing clean components using modular principles and custom animations.' },
  { phase: '04', title: 'Vitals Optimization', desc: 'Auditing bundle sizes, image distributions, and performance parameters.' },
];

export const testimonials = [
  { name: 'Sarah Jenkins', role: 'CTO at FinSphere', quote: 'An extraordinary developer who perfectly bridges the gap between premium design art and robust frontend performance execution.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { name: 'David Chen', role: 'Founder, LinearScale', quote: 'The interactive animations built into our SaaS platform elevated our brand to an elite status. Absolute velocity and clean code.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' }
];