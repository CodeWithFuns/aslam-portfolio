import { LazyMotion, MotionConfig } from 'motion/react';

const loadFeatures = () => import('./motion-features.js').then((m) => m.default);

// `m.*` components render immediately; animation features (incl. layout
// animations) arrive in a separate chunk. reducedMotion="user" honours the
// visitor's OS setting for every Motion animation.
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
