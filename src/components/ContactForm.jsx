import { useState } from 'react';
import '../styles/ContactForm.css';

const ContactForm = () => {
  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus('');

    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://formspree.io/f/mnnzbqqq', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      const result = await response.json();
      setStatus(result.ok ? 'Message sent!' : 'Failed to send. Try again.');
    } catch {
      setStatus('Error occurred.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" type="text" required placeholder="Your Name" />
        <input name="email" type="email" required placeholder="Your Email" />
        <textarea name="message" required placeholder="Your Message" />
        <button type="submit" disabled={isSending}>
          {isSending ? <div className="spinner" /> : 'Send'}
        </button>
        <p>{status}</p>
      </form>
    </section>
  );
};

export default ContactForm;
