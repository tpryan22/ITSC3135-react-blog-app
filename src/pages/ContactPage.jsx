import { useState } from "react";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="contact-card">
      <h2>Contact Me</h2>
      <p>
        Have a question or want to get in touch?
        Fill out the form below!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            rows="5"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-button">
          Send Message
        </button>
      </form>

      {submitted && (
        <p>Form completed! This demo does not send messages.</p>
      )}
    </section>
  );
}

export default ContactPage;
