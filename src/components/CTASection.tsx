import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';

export const CTASection = () => (
  <section id="contact" className="contact-section">
    <div className="section-wrap contact-wrap">
      <motion.div
        className="contact-copy"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-index">04 / CONTACT</span>
        <h2>Have a good<br /><em>question in mind?</em></h2>
        <p>I’m always glad to connect about research, analytics and meaningful work.</p>
        <a className="contact-email" data-cursor="SAY HI" href="mailto:dev.rudra812006@gmail.com">
          Start a conversation <ArrowUpRight size={18} />
        </a>
      </motion.div>
      <div className="contact-details">
        <a href="mailto:dev.rudra812006@gmail.com">
          <span><Mail size={17} /> EMAIL</span>
          dev.rudra812006@gmail.com <ArrowUpRight size={15} />
        </a>
        <a href="tel:+917355044969">
          <span><Phone size={17} /> PHONE</span>
          +91 73550 44969 <ArrowUpRight size={15} />
        </a>
        <a href="https://linkedin.com/in/rudra-singh-5a6399298" target="_blank" rel="noreferrer">
          <span>LINKEDIN</span>
          Connect with Rudra <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  </section>
);
