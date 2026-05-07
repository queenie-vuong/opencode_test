import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Alex Rivera',
    role: 'CEO, TechStart',
    text: 'HY3 transformed our entire brand presence. The results speak for themselves—our engagement tripled in two months.',
  },
  {
    name: 'Sarah Chen',
    role: 'Founder, Artisan Co.',
    text: 'Finally, an agency that gets it. No cookie-cutter templates, just pure creative that actually converts.',
  },
  {
    name: 'Marcus Johnson',
    role: 'Marketing Director, Nova Corp',
    text: 'The attention to detail is unreal. Every pixel has purpose. Our brand has never looked this cohesive.',
  },
];

const Testimonials = () => {
  return (
    <motion.section
      id="testimonials"
      className="testimonials"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title">Client <span className="accent">Voices</span></h2>
      <div className="testimonials__grid">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="testimonial-card"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="testimonial-card__quote">"</div>
            <p className="testimonial-card__text">{testimonial.text}</p>
            <div className="testimonial-card__author">
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Testimonials;
