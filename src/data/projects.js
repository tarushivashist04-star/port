export const projectTags = ['All', 'React', 'JavaScript', 'C++', 'GameDev'];

const projects = [
  {
    id: 1,
    name: 'Astral Study Planner',
    description:
      'A responsive React productivity app with recurring tasks, streak logic, and dark mode.',
    tags: ['React', 'JavaScript'],
    role: 'Solo Developer',
    techStack: ['React', 'CSS', 'LocalStorage'],
    imageAlt: 'Preview card with parchment planner and glowing task badges',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourname/astral-study-planner',
    demo: 'https://example.com/demo/astral-study-planner',
    details:
      'Designed for students who want cozy focus sessions. Features keyboard shortcuts and reduced-motion friendly transitions.'
  },
  {
    id: 2,
    name: 'Potion Physics Sandbox',
    description: 'A browser-based mini simulation where ingredient combos trigger particle reactions.',
    tags: ['JavaScript', 'GameDev'],
    role: 'Gameplay + UI Engineer',
    techStack: ['Vanilla JS', 'Canvas API', 'Web Audio'],
    imageAlt: 'Colorful potion simulation interface with controls and reaction panel',
    image: 'https://images.unsplash.com/photo-1518134346374-184f9d21cea2?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourname/potion-physics-sandbox',
    demo: 'https://example.com/demo/potion-physics',
    details:
      'Built a performant loop at 60fps using requestAnimationFrame, with optional performance mode for low-end devices.'
  },
  {
    id: 3,
    name: 'Rune Compiler CLI',
    description: 'A C++ command-line parser and transpiler project with detailed diagnostics output.',
    tags: ['C++'],
    role: 'Systems Developer',
    techStack: ['C++17', 'CMake', 'Catch2'],
    imageAlt: 'Terminal and code editor showing compiler diagnostics and source files',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    github: 'https://github.com/yourname/rune-compiler',
    demo: 'https://example.com/rune-compiler-docs',
    details:
      'Focused on lexer/parser architecture, robust error messages, and maintainable module boundaries.'
  }
];

export default projects;
