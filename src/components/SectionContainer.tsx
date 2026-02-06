import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: 'white' | 'soft' | 'navy';
}

export default function SectionContainer({ 
  children, 
  className = '', 
  id,
  background = 'white' 
}: SectionContainerProps) {
  const backgroundClasses = {
    white: 'bg-white',
    soft: 'bg-[#F6F8FC]',
    navy: 'bg-[#0A1D3B] text-white'
  };

  return (
    <section 
      id={id}
      className={`py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 ${backgroundClasses[background]} ${className}`}
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

