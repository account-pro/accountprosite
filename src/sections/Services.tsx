import { useState, useEffect, useRef } from 'react';
import SectionContainer from '../components/SectionContainer';
import ServiceCard from '../components/ServiceCard';
import CTA from '../components/CTA';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: 'Tax Preparation',
      description: 'Comprehensive tax planning and preparation services to maximize your deductions and ensure full compliance with federal and state regulations.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Bookkeeping',
      description: 'Accurate, real-time financial record-keeping that gives you clear visibility into your business performance and cash flow.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      title: 'Payroll Management',
      description: 'Streamlined payroll processing with automated tax calculations, direct deposit, and comprehensive reporting to keep your team paid on time.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'Business Advisory',
      description: 'Strategic financial consulting to help you make informed decisions, optimize operations, and accelerate your business growth trajectory.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: 'Financial Reporting',
      description: 'Comprehensive financial statements, cash flow analysis, and custom reports that provide actionable insights for stakeholders and decision-makers.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: 'Audit & Compliance',
      description: 'Expert audit services and compliance reviews to ensure your business meets all regulatory requirements and maintains financial integrity.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    // Track which card is most visible/centered
    const handleScroll = () => {
      const cards = carousel.querySelectorAll('.service-card-wrapper');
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

    // Throttle scroll events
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
    handleScroll(); // Initial check

    return () => {
      carousel.removeEventListener('scroll', throttledScroll);
    };
  }, [services.length]);

  return (
    <SectionContainer id="services" background="white">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 relative inline-block pb-6">
          <span className="bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] bg-clip-text text-transparent">
            Comprehensive Accounting Services
          </span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] rounded-full" />
        </h2>
        <p className="text-lg md:text-xl text-[#6D7480] max-w-2xl mx-auto px-4 sm:px-0">
          Tailored financial solutions designed to support your business at every stage of growth
        </p>
      </div>

      {/* Mobile: Horizontal Scrollable Carousel, Desktop: Grid */}
      <div className="mb-12 services-container">
        <div 
          ref={carouselRef}
          className="services-carousel sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <div key={service.title} className="service-card-wrapper sm:w-auto">
              <ServiceCard
                title={service.title}
                description={service.description}
                icon={service.icon}
                index={index}
              />
            </div>
          ))}
        </div>
        
        {/* Dot Indicators - Mobile Only */}
        <div className="flex justify-center gap-2 mt-6 sm:hidden">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                const carousel = carouselRef.current;
                if (carousel) {
                  const cards = carousel.querySelectorAll('.service-card-wrapper');
                  const targetCard = cards[index] as HTMLElement;
                  if (!targetCard) return;
                  
                  // Scroll to center the card (accounting for gap)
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
              aria-label={`Go to service ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        /* Mobile Carousel Styles */
        @media (max-width: 768px) {
          .services-container {
            margin-left: -1rem;
            margin-right: -1rem;
            padding: 0;
            overflow: visible;
            width: calc(100% + 2rem);
          }
          
          .services-carousel {
            display: flex;
            grid-template-columns: none;
            gap: 1rem;
            overflow-x: auto;
            overflow-y: hidden;
            scroll-snap-type: x mandatory;
            scroll-padding: 0;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding: 1rem 0;
            margin: 0;
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
          
          .services-carousel::-webkit-scrollbar {
            display: none;
          }
          
          .service-card-wrapper {
            flex: 0 0 calc(100vw - 4rem);
            width: calc(100vw - 4rem);
            min-width: calc(100vw - 4rem);
            max-width: calc(100vw - 4rem);
            scroll-snap-align: center;
            scroll-snap-stop: always;
          }
        }
        
        /* Desktop Grid Styles */
        @media (min-width: 640px) {
          .services-container {
            margin-left: 0;
            margin-right: 0;
            width: 100%;
          }
          
          .services-carousel {
            display: grid;
            overflow-x: visible;
            padding: 0;
          }
          
          .service-card-wrapper {
            width: auto;
            min-width: auto;
            max-width: none;
            flex: none;
            margin-right: 0;
          }
        }
      `}</style>

      <div className="text-center">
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

