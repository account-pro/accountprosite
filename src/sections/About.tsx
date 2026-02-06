import { motion } from 'framer-motion';
import SectionContainer from '../components/SectionContainer';

export default function About() {
  const stats = [
    { value: '25+', label: 'Years in Business', sublabel: 'Established 1999' },
    { value: '1,200+', label: 'Clients Served', sublabel: 'Growing businesses' },
    { value: '96%', label: 'Client Retention', sublabel: 'Long-term partnerships' },
    { value: '50+', label: 'Certified Experts', sublabel: 'CPA & CMA certified' },
  ];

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
    <SectionContainer id="about" background="soft">
      <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center px-4 sm:px-0">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-[#0A1D3B]">
            <span className="text-[#0A1D3B]">Trusted</span>{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] bg-clip-text text-transparent">Financial Partners</span>
              <span className="absolute bottom-0 left-0 right-0 h-3 bg-[#1B4E9B]/20 -z-10" style={{ height: '12px' }} />
            </span>
            {' '}for Growing Businesses
          </h2>
          <div className="space-y-4 text-base md:text-lg text-[#6D7480] leading-relaxed mb-6 md:mb-8">
            <p>
              For over two decades, we've been the trusted accounting partner for businesses 
              seeking precision, transparency, and strategic financial guidance. Our mission is 
              to empower your growth through data-driven insights and meticulous attention to detail.
            </p>
            <p>
              We combine deep industry expertise with cutting-edge technology to deliver accounting 
              solutions that not only meet compliance standards but drive real business value. 
              Every number tells a story, and we help you understand yours.
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="#about"
              onClick={(e) => handleClick(e, '#about')}
              className="inline-flex items-center text-[#1B4E9B] font-semibold hover:text-[#0A1D3B] transition-colors group"
            >
              Meet Our Experts
              <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Image with Stats */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Image Container with Creative Shapes */}
          <div className="relative">
            {/* Background Shapes */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#1B4E9B]/20 to-[#0A1D3B]/10 rounded-3xl blur-xl" />
            <div className="absolute top-1/4 -right-8 w-32 h-32 bg-[#1B4E9B]/10 rounded-full blur-2xl" />
            
            {/* Team Image */}
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl border border-[#D9DFE9]">
              <div className="aspect-[4/3] relative">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Professional accounting team collaborating"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0A1D3B]/25 to-[#1B4E9B]/20 pointer-events-none" aria-hidden />
              </div>
            </div>
          </div>

          {/* Stats Grid Overlay */}
          <div className="grid grid-cols-2 gap-3 mt-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-4 rounded-lg shadow-md border border-[#D9DFE9] hover:shadow-lg transition-shadow"
              >
                <div className="text-2xl font-bold text-[#0A1D3B] mb-1 tabular-nums">{stat.value}</div>
                <div className="text-xs font-semibold text-[#1B4E9B] mb-0.5">{stat.label}</div>
                <div className="text-[10px] text-[#6D7480] leading-tight">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionContainer>
  );
}

