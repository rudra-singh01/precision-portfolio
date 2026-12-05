import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight, Database, Download, MapPin } from 'lucide-react';

const proofPoints = [
  { value: '195', label: 'countries covered' },
  { value: '~120', label: 'profiles researched weekly' },
  { value: '200k+', label: 'Airbnb listings analysed' },
];

export const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 110]);
  const titleY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 54]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -30]);

  return (
    <section id="hero" ref={heroRef} className="hero section-wrap">
      <motion.div className="hero-grid" style={{ y: gridY }} aria-hidden="true" />
      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="status-dot" />
          RESEARCH ANALYST <span className="eyebrow-divider">/</span> DATA ANALYST
        </motion.div>

        <motion.div
          className="hero-heading"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
        >
          <motion.h1 className="hero-title hero-title-parallax" style={{ y: titleY }}>
            Rudra
            <br />
            <span>Singh<span className="title-period">.</span></span>
          </motion.h1>
        </motion.div>

        <motion.div
          className="hero-intro"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          <p className="pt-2">
            I turn complex information into <em>clear, dependable insight</em>—from
            compliance research to thoughtful analytics and reporting.
          </p>
          <div className="hero-location"><MapPin size={15} /> New Delhi, India</div>
          <div className="hero-actions">
            <a className="button button-dark" data-cursor="EXPLORE" href="#selected-work">
              Explore my work <ArrowDownRight size={16} />
            </a>
            <a className="text-link" data-cursor="PDF" href="/Rudra_Singh_Resume.pdf" download>
              <Download size={15} /> Download résumé
            </a>
          </div>
        </motion.div>

        <motion.div className="proof-card" style={{ y: cardY }}>
          <div className="proof-card-top">
            <span className="proof-kicker">A few numbers</span>
            <Database size={16} strokeWidth={1.6} />
          </div>
          {proofPoints.map((point, index) => (
            <div className="proof-row" key={point.label}>
              <span className="proof-index">0{index + 1}</span>
              <span className="proof-value">{point.value}</span>
              <span className="proof-label">{point.label}</span>
            </div>
          ))}
          <a className="proof-foot" href="#experience">
            Grounded in real work <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>

      <a className="scroll-cue" href="#experience" aria-label="Scroll to experience">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
};
