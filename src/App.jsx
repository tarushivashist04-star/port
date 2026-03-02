import { useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import ProjectsGrid from './components/ProjectsGrid';
import ProjectModal from './components/ProjectModal';
import About from './components/About';
import BlogNotes from './components/BlogNotes';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import useRevealOnScroll from './hooks/useRevealOnScroll';

function App() {
  const [theme, setTheme] = useState('parchment');
  const [accent, setAccent] = useState('gold');
  const [activeProject, setActiveProject] = useState(null);

  useRevealOnScroll();

  const toggleTheme = () => setTheme((prev) => (prev === 'parchment' ? 'night' : 'parchment'));
  const toggleAccent = () => setAccent((prev) => (prev === 'gold' ? 'emerald' : 'gold'));

  return (
    <div className="app" data-theme={theme} data-accent={accent}>
      <NavBar theme={theme} accent={accent} onThemeToggle={toggleTheme} onAccentToggle={toggleAccent} />
      <main>
        <Hero />
        <ProjectsGrid onOpenProject={setActiveProject} />
        <About />
        <BlogNotes />
        <ContactForm />
      </main>
      <Footer />
      <ProjectModal isOpen={Boolean(activeProject)} project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

export default App;
