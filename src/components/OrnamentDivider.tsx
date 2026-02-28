import { motion } from "framer-motion";

const OrnamentDivider = ({ className = "" }: { className?: string }) => (
  <div className={`ornament-divider my-6 ${className}`}>
    <span className="text-gold text-2xl">✦</span>
  </div>
);

export default OrnamentDivider;
