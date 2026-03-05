import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const SectionWrapper = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`relative py-24 sm:py-32 ${className}`}
    >
      {children}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-px line-gold opacity-40" />
    </motion.section>
  );
};

export default SectionWrapper;
