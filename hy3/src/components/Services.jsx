import { motion } from 'framer-motion';

const services = [
  {
    title: 'Brand Strategy',
    desc: 'Positioning that cuts through. We define who you are and why you matter.',
    icon: '◆',
  },
  {
    title: 'Visual Identity',
    desc: 'Logos, typography, and color systems that refuse to be ignored.',
    icon: '▲',
  },
  {
    title: 'Digital Campaigns',
    desc: 'Multi-channel execution with precision targeting and bold creative.',
    icon: '●',
  },
  {
    title: 'Content Creation',
    desc: 'Photography, video, and copy that tells your story authentically.',
    icon: '■',
  },
  {
    title: 'Web Design',
    desc: 'Custom sites that load fast and convert visitors into believers.',
    icon: '◢',
  },
  {
    title: 'Analytics & Growth',
    desc: 'Data-driven insights that fuel continuous improvement and ROI.',
    icon: '◈',
  },
];

const Services = () => {
  return (
    <motion.section
      id="services"
      className="services"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2 className="section-title">Our <span className="accent">Services</span></h2>
      <div className="services__grid">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="service-card"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
          >
            <span className="service-card__icon">{service.icon}</span>
            <h3 className="service-card__title">{service.title}</h3>
            <p className="service-card__desc">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Services;
