import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      id="hero"
      className="hero"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 className="hero__title" variants={itemVariants}>
        HY<span className="hero__accent">3</span>
      </motion.h1>
      <motion.p className="hero__subtitle" variants={itemVariants}>
        Redefining digital marketing through bold design and uncompromising vision
      </motion.p>
      <motion.div className="hero__cta-group" variants={itemVariants}>
        <a href="#services" className="btn btn--primary">Explore Services</a>
        <a href="#contact" className="btn btn--outline">Get in Touch</a>
      </motion.div>
      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </motion.section>
  );
};

export default Hero;
