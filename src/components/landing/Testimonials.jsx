import "./Testimonials.css";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Restaurant Owner",
    message:
      "ZeroPlate AI helped us donate surplus food every evening instead of throwing it away.",
    emoji: "🍽️",
  },
  {
    name: "Hope Foundation",
    role: "NGO Partner",
    message:
      "The AI matching system reduced our food collection time by more than 40%.",
    emoji: "🤝",
  },
  {
    name: "Anjali",
    role: "Volunteer",
    message:
      "Every delivery reminds me that small actions can change someone's day.",
    emoji: "❤️",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="testimonials-container">

        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <p className="testimonials-subtitle">
            Success Stories
          </p>

          <h2 className="testimonials-title">
            People Behind Every Meal
          </h2>

          <p className="testimonials-description">
            Every rescued meal begins with someone choosing kindness.
          </p>

        </motion.div>

        <div className="testimonials-grid">

          {testimonials.map((item, index) => (

            <motion.div
              key={index}
              className="testimonial-card"
              whileHover={{
                y: -10,
                rotate: 1,
              }}
            >

              <div className="testimonial-emoji">
                {item.emoji}
              </div>

              <p className="testimonial-message">
                "{item.message}"
              </p>

              <div className="testimonial-author">

                <h3>{item.name}</h3>

                <span>{item.role}</span>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;