const milestones = [
  { year: '2022', text: 'Started building web apps and falling in love with component architecture.' },
  { year: '2023', text: 'Shipped first freelance UI projects and refined accessibility workflows.' },
  { year: '2024', text: 'Built React + JS portfolios, game prototypes, and reusable design systems.' }
];

function Timeline() {
  return (
    <ol className="timeline" aria-label="Education and experience timeline">
      {milestones.map((milestone) => (
        <li key={milestone.year}>
          <span>{milestone.year}</span>
          <p>{milestone.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default Timeline;
