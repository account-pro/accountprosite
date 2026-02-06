export default function Footer() {
  const services = [
    { label: 'Tax Preparation', href: '#services' },
    { label: 'Bookkeeping', href: '#services' },
    { label: 'Payroll Management', href: '#services' },
    { label: 'Business Advisory', href: '#services' },
    { label: 'Financial Reporting', href: '#services' },
  ];

  const company = [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#about' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Careers', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ];

  const contact = [
    { label: 'Contact Us', href: '#contact' },
    { label: 'Schedule Consultation', href: '#contact' },
    { label: 'Support', href: '#' },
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
    <footer className="bg-[#0A1D3B] text-white w-full">
      <div className="container-custom py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 px-4 sm:px-0">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4 mt-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1B4E9B] to-[#2B5FAF] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="font-bold text-xl">AccountPro</span>
            </div>
            <p className="text-[#D9DFE9] text-sm mb-6">
              Trusted accounting expertise for growing businesses worldwide.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1B4E9B] rounded-lg flex items-center justify-center hover:bg-[#2B5FAF] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="text-[#D9DFE9] text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="text-[#D9DFE9] text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter Column */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 mb-6">
              {contact.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="text-[#D9DFE9] text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div>
              <h4 className="font-semibold mb-2 text-sm">Newsletter</h4>
              <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-2 bg-[#1B4E9B] border border-[#2B5FAF] rounded-lg text-white placeholder-[#D9DFE9] text-sm focus:outline-none focus:ring-2 focus:ring-[#2B5FAF]"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-[#1B4E9B] hover:bg-[#2B5FAF] text-white rounded-lg font-semibold text-sm transition-colors rounded"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#1B4E9B] mt-12 pt-8 text-center text-[#D9DFE9] text-sm">
          <p>&copy; {new Date().getFullYear()} AccountPro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

