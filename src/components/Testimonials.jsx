import { useEffect, useRef, useState } from 'react';
import '../styles/Testimonials.css';

const testimonials = [
  {
    name: "Alemu Tadesse",
    title: "Home Buyer",
    text: "DreamHomes helped me find the perfect home within a week. Amazing service!",
  },
  {
    name: "Liya Mekonnen",
    title: "Property Investor",
    text: "I’ve worked with many agencies, but DreamHomes stands out with their fast support and clean UI.",
  },
  {
    name: "Daniel Abebe",
    title: "Landlord",
    text: "Listed my property and got high-quality renters in days. Love the platform!",
  },
  {
    name: "Hanna Yosef",
    title: "First-Time Renter",
    text: "This site made my first renting experience smooth and stress-free. Thank you!",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Auto-play every 6 seconds
  useEffect(() => {
    const timer = setTimeout(next, 6000);
    return () => clearTimeout(timer);
  }, [index]);

  // Swipe handling
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX.current) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) prev();
    else if (diff < -50) next();
    touchStartX.current = null;
  };

  return (
    <section
      className="testimonials"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h2>What Our Clients Say</h2>

      <div className="testimonial-card">
        <p>“{testimonials[index].text}”</p>
        <h4>- {testimonials[index].name}</h4>
        <small>{testimonials[index].title}</small>
      </div>

      <div className="testimonial-controls">
        <button onClick={prev}>&larr;</button>
        <button onClick={next}>&rarr;</button>
      </div>

      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
