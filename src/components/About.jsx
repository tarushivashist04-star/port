import Timeline from './Timeline';

function About() {
  return (
    <section id="about" className="section reveal" aria-labelledby="about-title">
      <h2 id="about-title">About Me</h2>
      <p>
        I’m a front-end developer who loves blending narrative design with clean engineering. My work prioritizes
        accessibility, performance, and expressive visuals that never compromise usability.
      </p>
      <ul className="tag-list" aria-label="Skills">
        {['React', 'JavaScript', 'C++', 'Accessibility', 'Performance', 'CSS Animation'].map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <Timeline />
    </section>
  );
}

export default About;
