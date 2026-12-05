import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDownRight, Check, ScanSearch, Shapes, Sparkles } from 'lucide-react';

const steps = [
  {
    number: '01',
    label: 'TRACE THE SOURCE',
    text: 'Start with the record, not the assumption.',
    icon: ScanSearch,
  },
  {
    number: '02',
    label: 'VERIFY THE DETAIL',
    text: 'Cross-check facts against credible evidence.',
    icon: Check,
  },
  {
    number: '03',
    label: 'GIVE IT STRUCTURE',
    text: 'Turn raw information into data people can use.',
    icon: Shapes,
  },
  {
    number: '04',
    label: 'SURFACE THE SIGNAL',
    text: 'Make the important thing clear at a glance.',
    icon: Sparkles,
  },
];

export const StorySection = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 72%', 'end 52%'],
  });
  return (
    <section className="story-section" aria-labelledby="story-title">
      <div className="section-wrap story-wrap">
        <div className="story-heading">
          <span className="section-index">THE THREAD THROUGH IT ALL</span>
          <h2 id="story-title">Trust the process.<br /><em>Then trust the result.</em></h2>
          <p>Every useful insight has a story behind it. This is how I get from a source to a signal.</p>
        </div>

        <div className="story-rail" ref={railRef}>
          <div className="story-track" aria-hidden="true">
            <motion.div
              className="story-track-progress story-track-progress-horizontal"
              style={{ scaleX: reduceMotion ? 1 : scrollYProgress, transformOrigin: 'left' }}
            />
            <motion.div
              className="story-track-progress story-track-progress-vertical"
              style={{ scaleY: reduceMotion ? 1 : scrollYProgress, transformOrigin: 'top' }}
            />
          </div>
          <div className="story-steps">
            {steps.map((step, index) => (
              <motion.article
                className="story-step"
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-35px' }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.1 }}
              >
                <span className="story-step-icon"><step.icon size={16} strokeWidth={1.7} /></span>
                <span className="story-step-number">{step.number}</span>
                <h3>{step.label}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <a className="story-next" href="#experience">
          See the experience behind it <ArrowDownRight size={15} />
        </a>
      </div>
    </section>
  );
};
