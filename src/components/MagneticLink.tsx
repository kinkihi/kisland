import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode, MouseEvent } from 'react';
import { useRef, useState } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function MagneticLink({ href, children, className }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function onMove(e: MouseEvent) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.18, y: y * 0.18 });
  }

  function onLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={reduce ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 22, mass: 0.4 }}
    >
      {children}
    </motion.a>
  );
}
