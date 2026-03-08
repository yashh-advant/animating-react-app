import { motion } from 'framer-motion';
export default function Badge({ caption }) {
  return (
    <motion.span className="badge" animate={{ scale: 1.2 }}>
      {caption}
    </motion.span>
  );
}
