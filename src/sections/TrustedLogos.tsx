import SectionContainer from '../components/SectionContainer';

export default function TrustedLogos() {
  // Using well-known company names/logos for the carousel
  const logos = [
    { name: 'Microsoft', logo: 'Microsoft' },
    { name: 'Amazon', logo: 'Amazon' },
    { name: 'Google', logo: 'Google' },
    { name: 'Apple', logo: 'Apple' },
    { name: 'Meta', logo: 'Meta' },
    { name: 'Tesla', logo: 'Tesla' },
    { name: 'IBM', logo: 'IBM' },
    { name: 'Oracle', logo: 'Oracle' },
  ];

  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [...logos, ...logos];

  return (
    <SectionContainer background="white">
      <div className="text-center mb-6 md:mb-8">
        <span className="text-xs sm:text-sm font-normal text-[#6D7480] uppercase tracking-widest block mb-2 sm:mb-3 px-4" style={{ letterSpacing: '4px' }}>
          Trusted by growing businesses worldwide
        </span>
      </div>
      
      <div className="relative overflow-hidden py-4">
        <div className="flex logo-scroll">
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
            >
              <div className="w-32 h-16 sm:w-40 sm:h-20 flex items-center justify-center">
                <div className="text-[#6D7480] text-sm sm:text-base font-semibold tracking-wide opacity-70 hover:opacity-100 transition-opacity whitespace-nowrap">
                  {logo.logo}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .logo-scroll {
          display: flex;
          animation: scroll 25s linear infinite;
          width: fit-content;
        }
        .logo-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </SectionContainer>
  );
}
