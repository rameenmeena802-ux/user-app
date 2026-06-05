import { motion } from 'framer-motion';
import Hero from '../sections/Hero';
import Manifesto from '../sections/Manifesto';
import Anatomy from '../sections/Anatomy';
import Tiers from '../sections/Tiers';
import ParchmentUnroll from '../effects/ParchmentUnroll';

export default function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ParchmentUnroll />
      <Hero />
      <Manifesto />
      <Anatomy />
      <Tiers />
    </motion.main>
  );
}
