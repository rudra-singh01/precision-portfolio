import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState('');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const trailX = useSpring(x, { damping: 23, stiffness: 105, mass: 0.72 });
  const trailY = useSpring(y, { damping: 23, stiffness: 105, mass: 0.72 });
  const haloX = useSpring(x, { damping: 32, stiffness: 70, mass: 1.1 });
  const haloY = useSpring(y, { damping: 32, stiffness: 70, mass: 1.1 });

  useEffect(() => {
    const pointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    if (!pointer.matches || reduceMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-enabled');

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        setVisible(false);
        return;
      }

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest('a, button, [role="button"], [data-cursor]');
      setHoverLabel(interactive?.getAttribute('data-cursor') || (interactive ? 'GO' : ''));
    };

    const onOut = (event: PointerEvent) => {
      const next = event.relatedTarget;
      if (!(next instanceof Element)) setHoverLabel('');
      else if (!next.closest('a, button, [role="button"], [data-cursor]')) setHoverLabel('');
    };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointerout', onOut);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      document.documentElement.classList.remove('custom-cursor-enabled');
    };
  }, [reduceMotion, x, y]);

  if (!enabled) return null;

  return (
    <div className={`cursor-system${visible ? ' cursor-visible' : ''}${hoverLabel ? ' cursor-hover' : ''}`} aria-hidden="true">
      <motion.div className="cursor-halo" style={{ x: haloX, y: haloY }} />
      <motion.div className="cursor-orbit" style={{ x: trailX, y: trailY }}>
        <span className="cursor-orbit-satellite" />
      </motion.div>
      <motion.div className="cursor-core" style={{ x, y }}>
        <span className="cursor-crosshair cursor-crosshair-x" />
        <span className="cursor-crosshair cursor-crosshair-y" />
        <span className="cursor-center" />
        <span className="cursor-label">{hoverLabel}</span>
      </motion.div>
    </div>
  );
};
