import { motion } from 'framer-motion';

interface CTAProps {
  primaryText: string;
  secondaryText?: string;
  primaryHref: string;
  secondaryHref?: string;
  variant?: 'primary' | 'secondary' | 'hero';
  className?: string;
}

export default function CTA({
  primaryText,
  secondaryText,
  primaryHref,
  secondaryHref,
  variant = 'primary',
  className = '',
}: CTAProps) {
  const getPrimaryButtonClass = () => {
    if (variant === 'hero') {
      return 'bg-white hover:bg-white/90 text-[#0A1D3B]';
    }
    if (variant === 'primary') {
      return 'bg-[#1B4E9B] hover:bg-[#0A1D3B] text-white';
    }
    return 'bg-white hover:bg-[#F6F8FC] text-[#0A1D3B]';
  };

  const getSecondaryButtonClass = () => {
    if (variant === 'hero') {
      return 'border-2 border-white text-white hover:bg-white hover:text-[#0A1D3B]';
    }
    if (variant === 'primary') {
      return 'border-2 border-white text-white hover:bg-white/10';
    }
    return 'border-2 border-[#0A1D3B] text-[#0A1D3B] hover:bg-[#0A1D3B] hover:text-white';
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full sm:w-auto"
      >
        <a
          href={primaryHref}
          onClick={(e) => handleClick(e, primaryHref)}
          className={`inline-block w-full sm:w-auto text-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all rounded ${getPrimaryButtonClass()}`}
        >
          {primaryText}
        </a>
      </motion.div>
      {secondaryText && secondaryHref && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full sm:w-auto"
        >
          <a
            href={secondaryHref}
            onClick={(e) => handleClick(e, secondaryHref)}
            className={`inline-block w-full sm:w-auto text-center px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all rounded ${getSecondaryButtonClass()}`}
          >
            {secondaryText}
          </a>
        </motion.div>
      )}
    </div>
  );
}

