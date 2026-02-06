import { motion } from 'framer-motion';
import CTA from '../components/CTA';

export default function CTABanner() {
  return (
    <section id="contact" className="relative py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32 overflow-hidden bg-gradient-to-br from-[#0A1D3B] via-[#1B4E9B] to-[#0A1D3B]">
      {/* Floating Shapes Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
        />
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white rounded-full opacity-40 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-white rounded-full opacity-30 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto text-white px-4 sm:px-0"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-blue-200 via-cyan-100 to-white bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)] [text-shadow:_0_0_30px_rgba(255,255,255,0.3)]">
              Let's Elevate Your Financial Future
            </span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] mb-8 md:mb-10 leading-relaxed">
            Speak with a certified accountant today and discover how we can transform your financial operations.
          </p>
          <CTA
            primaryText="Book a Free Consultation"
            secondaryText="Contact Us"
            primaryHref="#contact"
            secondaryHref="#contact"
            variant="primary"
            className="justify-center"
          />
        </motion.div>
      </div>
    </section>
  );
}

