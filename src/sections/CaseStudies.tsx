import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SectionContainer from '../components/SectionContainer';

export default function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const caseStudies = [
    {
      problem: 'Complex multi-state tax compliance',
      solution: 'Implemented automated tax management system with real-time compliance monitoring',
      result: '40% reduction in tax preparation time',
      metric: '40%',
      metricLabel: 'Time Saved',
      industry: 'Manufacturing',
    },
    {
      problem: 'Inaccurate financial reporting',
      solution: 'Established comprehensive bookkeeping and reporting framework with monthly reviews',
      result: '100% accuracy in financial statements',
      metric: '100%',
      metricLabel: 'Accuracy Rate',
      industry: 'Technology',
    },
    {
      problem: 'Cash flow visibility challenges',
      solution: 'Deployed advanced cash flow forecasting and management tools',
      result: '25% improvement in cash flow management',
      metric: '25%',
      metricLabel: 'Improvement',
      industry: 'Retail',
    },
    {
      problem: 'Payroll processing inefficiencies',
      solution: 'Automated payroll system with integrated tax calculations and reporting',
      result: '60% faster payroll processing',
      metric: '60%',
      metricLabel: 'Faster',
      industry: 'Healthcare',
    },
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      const cards = carousel.querySelectorAll('.case-study-card-wrapper');
      if (cards.length === 0) return;

      const containerWidth = carousel.clientWidth;
      const scrollLeft = carousel.scrollLeft;
      const viewportCenter = scrollLeft + containerWidth / 2;

      let targetIndex = 0;
      let minDistance = Infinity;

      cards.forEach((card, index) => {
        const cardElement = card as HTMLElement;
        const cardLeft = cardElement.offsetLeft;
        const cardWidth = cardElement.offsetWidth;
        const cardCenter = cardLeft + cardWidth / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;
          targetIndex = index;
        }
      });

      setActiveIndex(targetIndex);
    };

    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    carousel.addEventListener('scroll', throttledScroll);
    handleScroll();

    return () => carousel.removeEventListener('scroll', throttledScroll);
  }, [caseStudies.length]);

  return (
    <SectionContainer id="case-studies" background="white">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-[#0A1D3B]">
          Proven{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] bg-clip-text text-transparent">Results</span>
            <span className="absolute bottom-0 left-0 right-0 h-3 bg-[#1B4E9B]/20 -z-10" style={{ height: '12px' }} />
          </span>
        </h2>
        <p className="text-lg md:text-xl text-[#6D7480] max-w-2xl mx-auto px-4 sm:px-0">
          Real outcomes from businesses we've helped transform
        </p>
      </div>

      {/* Mobile: Horizontal Scrollable Carousel, Desktop: Grid */}
      <div className="mb-12 case-studies-container">
        <div
          ref={carouselRef}
          className="case-studies-carousel sm:grid sm:grid-cols-2 gap-6 md:gap-8"
        >
          {caseStudies.map((study, index) => (
            <div key={index} className="case-study-card-wrapper sm:w-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-[#D9DFE9] relative overflow-hidden group h-full"
              >
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1B4E9B]/10 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />

                <div className="relative z-10">
                  {/* Industry Badge */}
                  <div className="inline-block px-3 py-1 bg-[#F6F8FC] text-[#1B4E9B] text-xs font-semibold rounded-full mb-4">
                    {study.industry}
                  </div>

                  {/* Problem */}
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-[#6D7480] mb-2">Challenge</div>
                    <p className="text-[#0A1D3B] font-medium">{study.problem}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-[#6D7480] mb-2">Solution</div>
                    <p className="text-[#6D7480]">{study.solution}</p>
                  </div>

                  {/* Result with Metric */}
                  <div className="mt-6 pt-6 border-t border-[#D9DFE9]">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-sm font-semibold text-[#6D7480] mb-1">Result</div>
                        <p className="text-[#0A1D3B] font-semibold">{study.result}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-[#1B4E9B] tabular-nums">{study.metric}</div>
                        <div className="text-xs text-[#6D7480]">{study.metricLabel}</div>
                      </div>
                    </div>
                  </div>

                  {/* Simple Chart Visualization */}
                  <div className="mt-4 h-2 bg-[#F6F8FC] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      className="h-full bg-gradient-to-r from-[#0A1D3B] to-[#1B4E9B] rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Dot Indicators - Mobile Only */}
        <div className="flex justify-center gap-2 mt-6 sm:hidden">
          {caseStudies.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                const carousel = carouselRef.current;
                if (carousel) {
                  const cards = carousel.querySelectorAll('.case-study-card-wrapper');
                  const targetCard = cards[index] as HTMLElement;
                  if (!targetCard) return;

                  const cardLeft = targetCard.offsetLeft;
                  const cardWidth = targetCard.offsetWidth;
                  const containerWidth = carousel.clientWidth;
                  const scrollPosition = cardLeft - (containerWidth - cardWidth) / 2;

                  carousel.scrollTo({
                    left: Math.max(0, scrollPosition),
                    behavior: 'smooth'
                  });
                }
              }}
              className={`transition-all duration-300 rounded-full ${
                activeIndex === index
                  ? 'w-8 h-2 bg-[#1B4E9B]'
                  : 'w-2 h-2 bg-[#D9DFE9]'
              }`}
              aria-label={`Go to case study ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .case-studies-container {
            margin-left: -1rem;
            margin-right: -1rem;
            width: calc(100% + 2rem);
            overflow: visible;
            padding: 0;
          }

          .case-studies-carousel {
            display: flex;
            grid-template-columns: none;
            gap: 1rem;
            overflow-x: auto;
            overflow-y: hidden;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding: 1rem 0;
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }

          .case-studies-carousel::-webkit-scrollbar {
            display: none;
          }

          .case-study-card-wrapper {
            flex: 0 0 calc(100vw - 4rem);
            width: calc(100vw - 4rem);
            min-width: calc(100vw - 4rem);
            max-width: calc(100vw - 4rem);
            scroll-snap-align: center;
            scroll-snap-stop: always;
          }
        }

        @media (min-width: 640px) {
          .case-studies-container {
            margin-left: 0;
            margin-right: 0;
            width: 100%;
          }

          .case-studies-carousel {
            display: grid;
            overflow-x: visible;
            padding: 0;
          }

          .case-study-card-wrapper {
            width: auto;
            min-width: auto;
            max-width: none;
            flex: none;
          }
        }
      `}</style>
    </SectionContainer>
  );
}

