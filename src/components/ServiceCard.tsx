import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  index: number;
}

export default function ServiceCard({ title, description, icon, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
    >
      <div className="relative h-full min-h-[320px] flex flex-col p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-[#D9DFE9] overflow-hidden">
        {/* Diagonal Cut Effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1B4E9B]/10 to-transparent transform rotate-45 translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
        
        {/* Icon */}
        <div className="relative z-10 mb-6 w-16 h-16 bg-gradient-to-br from-[#0A1D3B] to-[#1B4E9B] rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
          {icon}
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col flex-grow">
          <h3 className="text-xl font-bold mb-3 text-[#0A1D3B] group-hover:text-[#1B4E9B] transition-colors">
            {title}
          </h3>
          <p className="text-[#6D7480] leading-relaxed flex-grow">
            {description}
          </p>
        </div>

        {/* Hover Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0A1D3B] to-[#1B4E9B] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
      </div>
    </motion.div>
  );
}

