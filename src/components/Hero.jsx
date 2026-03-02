import { useEffect, useState } from 'react';

const phrases = ['UI Alchemist', 'React Wizard', 'C++ Apprentice'];

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero reveal" aria-labelledby="hero-title">
      <div className="stars" aria-hidden="true" />
      <p className="eyebrow">Welcome to my enchanted dev journal</p>
      <h1 id="hero-title">I’m Your Name, crafting spellbinding front-end experiences.</h1>
      <p className="typed" aria-live="polite">
        {phrases[index]}
      </p>
      <p className="hero-copy">
        I blend semantic HTML, thoughtful animation, and performant React architecture to ship polished web
        experiences.
      </p>
      <div className="hero-actions">
        <a className="btn primary" href="#projects">
          See my work
        </a>
        <a className="btn secondary" href="#contact">
          Contact me
        </a>
      </div>
    </section>
  );
}

export default Hero;
