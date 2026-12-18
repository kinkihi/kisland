import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

type Props = {
  children: ReactNode;
  pathKey: string;
};

export default function PageTransition({ children, pathKey }: Props) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (reduce || !ready) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathKey}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
