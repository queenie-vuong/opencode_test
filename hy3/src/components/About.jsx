import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.section
      id="about"
      className="about"
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="about__content">
        <div className="about__text">
          <h2 className="section-title">About <span className="accent">HY3</span></h2>
          <p className="about__desc">
            We are a collective of designers and strategists who believe marketing shouldn't be generic.
            Every brand has a unique story—we craft the visual language to tell it.
          </p>
          <p className="about__desc">
            No templates. No shortcuts. Just pure, intentional design that breaks through the noise.
          </p>
        </div>
        <div className="about__stats">
          <div className="stat">
            <span className="stat__number">150+</span>
            <span className="stat__label">Brands Transformed</span>
          </div>
          <div className="stat">
            <span className="stat__number">98%</span>
            <span className="stat__label">Client Satisfaction</span>
          </div>
          <div className="stat">
            <span className="stat__number">12</span>
            <span className="stat__label">Design Awards</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
