const posts = [
  { title: 'Designing Glow Without Sacrificing Contrast', date: '2026-01-14', excerpt: 'Balancing magical mood with readable interfaces.' },
  { title: 'How I Build Lightweight Reveal Animations', date: '2025-11-02', excerpt: 'IntersectionObserver patterns that stay performant.' }
];

function BlogNotes() {
  return (
    <section id="blog" className="section reveal" aria-labelledby="blog-title">
      <h2 id="blog-title">Blog / Notes</h2>
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.title}>
            <h3>{post.title}</h3>
            <small>{post.date}</small>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BlogNotes;
