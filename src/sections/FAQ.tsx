import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionContainer from '../components/SectionContainer';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'What accounting services do you offer?',
      answer: 'We offer comprehensive accounting services including tax preparation and planning, bookkeeping, payroll management, financial reporting, business advisory, and audit & compliance services. Our team can handle everything from day-to-day financial record-keeping to strategic financial planning.',
    },
    {
      question: 'How much do your services cost?',
      answer: 'Our pricing varies based on the specific services you need and the size of your business. We offer customized packages tailored to your requirements. Contact us for a free consultation, and we\'ll provide a detailed quote based on your needs.',
    },
    {
      question: 'Do you work with businesses of all sizes?',
      answer: 'Yes, we work with businesses of all sizes, from startups and small businesses to mid-sized companies and large enterprises. Our services are scalable and can be customized to meet the unique needs of your business, regardless of size.',
    },
    {
      question: 'How quickly can you get started?',
      answer: 'We can typically get started within 1-2 weeks after our initial consultation. The exact timeline depends on the complexity of your needs and our current workload. We\'ll provide a clear timeline during our initial discussion.',
    },
    {
      question: 'What qualifications do your accountants have?',
      answer: 'Our team consists of certified professionals including CPAs (Certified Public Accountants) and CMAs (Certified Management Accountants) with decades of combined experience. All our accountants stay current with the latest accounting standards and regulations.',
    },
    {
      question: 'Will I have a dedicated account manager?',
      answer: 'Yes, you\'ll be assigned a dedicated account manager who will be your primary point of contact. This ensures consistent communication and a deep understanding of your business needs. Your account manager will coordinate with our team of specialists as needed.',
    },
    {
      question: 'How do you ensure data security and confidentiality?',
      answer: 'We take data security very seriously. We use encrypted systems, secure file transfer protocols, and follow strict confidentiality policies. All our staff are bound by confidentiality agreements, and we comply with all relevant data protection regulations.',
    },
    {
      question: 'Can you help with tax planning throughout the year?',
      answer: 'Absolutely! We believe in proactive tax planning rather than reactive tax preparation. We work with clients year-round to identify opportunities for tax savings, ensure compliance, and plan for upcoming tax obligations. This approach helps minimize your tax burden and avoid surprises.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <SectionContainer id="faq" background="soft">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 md:mb-16"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 relative inline-block pb-6">
          <span className="bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] bg-clip-text text-transparent">
            Frequently Asked Questions
          </span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] rounded-full" />
        </h2>
        <p className="text-lg md:text-xl text-[#6D7480] max-w-2xl mx-auto px-4 sm:px-0">
          Find answers to common questions about our accounting services
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto px-4 sm:px-0">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-xl border border-[#D9DFE9] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#1B4E9B]/20 rounded-xl"
              >
                <span className="text-lg font-semibold text-[#0A1D3B] pr-4">
                  {faq.question}
                </span>
                <motion.svg
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-6 h-6 text-[#1B4E9B]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0">
                      <p className="text-[#6D7480] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

