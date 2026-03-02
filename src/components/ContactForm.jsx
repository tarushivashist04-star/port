function ContactForm() {
  return (
    <section id="contact" className="section reveal" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>Have a project in mind? Send a message and I’ll reply by owl post (or email).</p>
      <form className="contact-form" action="https://formspree.io/f/your-id" method="POST">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" required />

        <button type="submit" className="btn primary">
          Send message
        </button>
      </form>
    </section>
  );
}

export default ContactForm;
