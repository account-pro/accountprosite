import { motion } from 'framer-motion';
import CTA from '../components/CTA';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1D3B] via-[#1B4E9B] to-[#0A1D3B] pt-28 md:pt-36">
      {/* Creative Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="shape-circle w-96 h-96 top-20 -left-48 opacity-30" />
        <div className="shape-circle w-80 h-80 bottom-20 -right-40 opacity-25" />
        <div className="shape-rectangle w-64 h-64 top-1/2 right-1/4 opacity-20" />
        <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-white rounded-full opacity-40 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-white rounded-full opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center px-4 sm:px-0">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left mb-4 md:mb-6"
            >
              <span className="text-xs sm:text-sm font-semibold text-white/80 uppercase tracking-wider block mb-3 sm:mb-4" style={{ letterSpacing: '3px' }}>
                Welcome to
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-200 via-cyan-100 to-white bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] [text-shadow:_0_0_30px_rgba(255,255,255,0.3)]">
                  Accounting Expertise You Can Count On
                </span>
              </h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] mb-6 md:mb-8 leading-relaxed"
            >
              Precision-driven financial solutions that empower your business to thrive and scale with confidence.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <CTA
                primaryText="Schedule a Consultation"
                secondaryText="See Services"
                primaryHref="#contact"
                secondaryHref="#contact"
                variant="hero"
              />
            </motion.div>
          </motion.div>

          {/* Right Image with Creative Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Image Container with Shapes */}
              <div className="relative">
                {/* Background Gradient Shapes */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#1B4E9B]/30 to-[#0A1D3B]/20 rounded-3xl blur-2xl transform rotate-6" />
                <div className="absolute -inset-2 bg-gradient-to-tr from-white/10 to-transparent rounded-3xl" />
                
                {/* Professional Image */}
                <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <div className="aspect-[4/3] relative">
                    <img
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                      alt="Professional business person"
                      className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0A1D3B]/25 to-[#1B4E9B]/20 pointer-events-none" aria-hidden />
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 shadow-lg"
                />
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-lg border border-white/20 shadow-lg"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/70 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

