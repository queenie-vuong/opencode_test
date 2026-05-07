import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <motion.section
      id="contact"
      className="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title">Start a <span className="accent">Project</span></h2>
      <p className="contact__subtitle">Ready to break the mold? Let's talk.</p>
      <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <input type="text" placeholder="Your Name" className="form-input" />
        </div>
        <div className="form-group">
          <input type="email" placeholder="Email Address" className="form-input" />
        </div>
        <div className="form-group">
          <textarea placeholder="Tell us about your project" className="form-input form-textarea" rows="5"></textarea>
        </div>
        <button type="submit" className="btn btn--primary btn--full">Send Message</button>
      </form>
    </motion.section>
  );
};

export default Contact;
