import { useEffect } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowDownRight, ScanSearch } from 'lucide-react';

const stages = ['COLLECT', 'VERIFY', 'ANALYSE', 'SURFACE'];

type PreloaderProps = {
  theme: 'light' | 'dark';
  onComplete: () => void;
};

export const Preloader = ({ theme, onComplete }: PreloaderProps) => {
  const progress = useMotionValue(0);
  const percentage = useTransform(progress, (value) => `${Math.round(value).toString().padStart(2, '0')}`);
  const progressScale = useTransform(progress, [0, 100], [0, 1]);
  const activeStage = useTransform(progress, (value) => (
    stages[Math.min(stages.length - 1, Math.floor(value / 25))]
  ));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = reduceMotion ? 0.2 : 1.55;
    const animation = animate(progress, 100, {
      duration,
      ease: [0.65, 0, 0.35, 1],
    });
    const timeout = window.setTimeout(onComplete, reduceMotion ? 350 : 1780);

    return () => {
      animation.stop();
      window.clearTimeout(timeout);
    };
  }, [onComplete, progress, reduceMotion]);

  return (
    <motion.div
      className="preloader"
      data-theme={theme}
      role="status"
      aria-label="Preparing Rudra Singh's portfolio"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="preloader-grid" aria-hidden="true" />
      <div className="preloader-inner">
        <div className="preloader-top">
          <span className="preloader-mark" aria-label="Rudra Singh">
            RS<span>.</span>
          </span>
          <span className="preloader-edition">RESEARCH / ANALYTICS / NEW DELHI</span>
          <span className="preloader-index"><i /> FIELD NOTES — 01</span>
        </div>

        <div className="preloader-main">
          <motion.div
            className="preloader-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <div className="preloader-kicker"><ScanSearch size={14} /> LOOKING CLOSER</div>
            <h1>
              Every clear answer<br />
              begins with <em>better questions.</em>
            </h1>
            <p>
              Tracing the details. Checking the sources. Finding the signal worth sharing.
            </p>
            <div className="preloader-status">
              <span className="preloader-status-dot" />
              <motion.span>{activeStage}</motion.span>
              <span className="preloader-status-rule" />
              <span>BUILDING THE PICTURE</span>
            </div>
          </motion.div>

          <motion.div
            className="preloader-console"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            aria-hidden="true"
          >
            <div className="console-heading">
              <span>FIELD / SIGNAL</span>
              <span><i /> LIVE ANALYSIS</span>
            </div>
            <div className="console-chart">
              <div className="console-grid-lines"><i /><i /><i /><i /></div>
              <svg viewBox="0 0 420 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="signal-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--loader-accent)" stopOpacity=".23" />
                    <stop offset="100%" stopColor="var(--loader-accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  className="console-area"
                  d="M0 123 C24 115 38 103 57 108 S91 66 116 84 S148 103 169 72 S207 38 229 61 S260 86 284 54 S323 80 345 45 S382 55 420 13 L420 150 L0 150 Z"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                />
                <motion.path
                  className="console-line"
                  d="M0 123 C24 115 38 103 57 108 S91 66 116 84 S148 103 169 72 S207 38 229 61 S260 86 284 54 S323 80 345 45 S382 55 420 13"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: reduceMotion ? 0.2 : 1.1, delay: reduceMotion ? 0 : 0.2, ease: 'easeInOut' }}
                />
                <motion.circle
                  className="console-point"
                  cx="420"
                  cy="13"
                  r="4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: reduceMotion ? 0 : 1.15, type: 'spring', stiffness: 260, damping: 16 }}
                />
              </svg>
              <span className="console-scan" />
            </div>
            <div className="console-readouts">
              <div><span>RECORDS REVIEWED</span><strong>195<span> / COUNTRIES</span></strong></div>
              <div><span>WEEKLY RESEARCH</span><strong>~120<span> / PROFILES</span></strong></div>
              <div><span>DATA QUALITY</span><strong>VERIFIED<span> / SOURCE-LED</span></strong></div>
            </div>
            <div className="console-footer">
              <span>TRACE <b>—</b> VALIDATE <b>—</b> UNDERSTAND</span>
              <ArrowDownRight size={14} />
            </div>
          </motion.div>
        </div>

        <div className="preloader-bottom">
          <div className="preloader-stages">
            {stages.map((stage, index) => (
              <motion.div
                className="preloader-stage"
                key={stage}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: reduceMotion ? 0 : 0.45 + index * 0.12 }}
              >
                <span>0{index + 1}</span>{stage}
              </motion.div>
            ))}
          </div>
          <div className="preloader-progress">
            <span>MAKING SENSE OF THE DETAILS</span>
            <div className="preloader-progress-track">
              <motion.div className="preloader-progress-fill" style={{ scaleX: progressScale }} />
            </div>
            <motion.strong>{percentage}</motion.strong>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
