import { motion } from 'framer-motion';
import SectionContainer from '../components/SectionContainer';
import CTA from '../components/CTA';

export default function WhyUs() {
  const features = [
    {
      title: 'Accuracy',
      description: 'Meticulous attention to detail ensures error-free financial records and compliance.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Transparency',
      description: 'Clear, honest communication with detailed reporting you can understand and trust.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
    {
      title: 'Certified Professionals',
      description: 'CPA and CMA certified experts with decades of combined industry experience.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
  ];

  return (
    <SectionContainer id="why-us" background="soft">
      <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center px-4 sm:px-0">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-[#0A1D3B]">
            Why Choose{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] bg-clip-text text-transparent">Us</span>
              <span className="absolute bottom-0 left-0 right-0 h-3 bg-[#1B4E9B]/20 -z-10" style={{ height: '12px' }} />
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#6D7480] mb-6 md:mb-8 leading-relaxed">
            We combine precision, transparency, and expertise to deliver accounting services 
            that go beyond compliance—driving real value for your business.
          </p>
          
          {/* Mobile: 3 separate cards | Desktop: single container */}
          <div className="flex flex-col gap-4 sm:gap-0 sm:block">
            <div className="relative corporate-pattern p-6 sm:p-8 rounded-2xl bg-white/50 backdrop-blur-sm border border-[#D9DFE9] sm:block hidden">
              <div className="relative z-10">
                <div className="space-y-6">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex flex-row items-start sm:items-center space-x-4"
                    >
                      <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#0A1D3B] to-[#1B4E9B] rounded-xl flex items-center justify-center text-white">
                        {feature.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-bold text-[#0A1D3B] mb-1 sm:mb-2">{feature.title}</h3>
                        <p className="text-sm sm:text-base text-[#6D7480] leading-relaxed">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            {/* Mobile only: 3 separate cards */}
            <div className="flex flex-col gap-4 sm:hidden">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative corporate-pattern p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-[#D9DFE9]"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#0A1D3B] to-[#1B4E9B] rounded-xl flex items-center justify-center text-white">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#0A1D3B] mb-2">{feature.title}</h3>
                      <p className="text-sm text-[#6D7480] leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Visual Element */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Abstract Corporate Pattern Visual */}
          <div className="relative h-96 corporate-pattern rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1B4E9B]/10 to-[#0A1D3B]/5" />
            
            {/* Geometric Shapes */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-[#1B4E9B]/20 rounded-full blur-xl" />
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#0A1D3B]/15 rounded-full blur-2xl" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-br from-[#1B4E9B]/30 to-transparent rounded-lg rotate-45" />
            
            {/* Data Visualization Elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 p-8">
                {[75, 90, 85].map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-[#0A1D3B] mb-2 tabular-nums">{value}%</div>
                    <div className="w-16 h-2 bg-[#D9DFE9] rounded-full mx-auto overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.2 + 0.3 }}
                        className="h-full bg-gradient-to-r from-[#0A1D3B] to-[#1B4E9B] rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="text-center mt-12">
        <CTA
          primaryText="Get Started"
          primaryHref="#contact"
          variant="primary"
          className="justify-center"
        />
      </div>
    </SectionContainer>
  );
}

