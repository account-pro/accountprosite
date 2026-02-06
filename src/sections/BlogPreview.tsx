import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionContainer from '../components/SectionContainer';

export default function BlogPreview() {
  const [showArticleModal, setShowArticleModal] = useState(false);

  const posts = [
    {
      title: 'Tax Planning Strategies for 2024',
      summary: 'Essential tax planning tips to maximize deductions and minimize liabilities for the upcoming tax year.',
      image: 'tax-planning',
      date: 'March 15, 2024',
    },
    {
      title: 'Understanding Cash Flow Management',
      summary: 'A comprehensive guide to managing cash flow effectively and avoiding common pitfalls that impact business growth.',
      image: 'cash-flow',
      date: 'March 8, 2024',
    },
    {
      title: 'The Future of Accounting Technology',
      summary: 'How AI and automation are reshaping the accounting industry and what it means for your business.',
      image: 'technology',
      date: 'March 1, 2024',
    },
  ];

  const handleArticleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setShowArticleModal(true);
  };

  return (
    <SectionContainer id="blog" background="soft">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 relative inline-block pb-6">
          <span className="bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] bg-clip-text text-transparent">
            Insights & Resources
          </span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] rounded-full" />
        </h2>
        <p className="text-lg md:text-xl text-[#6D7480] max-w-2xl mx-auto px-4 sm:px-0">
          Expert advice and industry insights to help you make informed financial decisions
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-0">
        {posts.map((post, index) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#D9DFE9] group"
          >
            {/* Image */}
            <div className="relative h-48 bg-gradient-to-br from-[#1B4E9B]/20 to-[#0A1D3B]/10 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-[#6D7480] opacity-50">
                  <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <p className="text-xs">Article Image</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="text-sm text-[#6D7480] mb-3">{post.date}</div>
              <h3 className="text-xl font-bold text-[#0A1D3B] mb-3 group-hover:text-[#1B4E9B] transition-colors">
                {post.title}
              </h3>
              <p className="text-[#6D7480] mb-4 leading-relaxed line-clamp-3">
                {post.summary}
              </p>
              <a
                href="#"
                onClick={handleArticleClick}
                className="inline-flex items-center text-[#1B4E9B] font-semibold hover:text-[#0A1D3B] transition-colors group/link"
              >
                Read More
                <svg className="ml-2 w-5 h-5 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      {/* View All Link */}
      <div className="text-center mt-12">
        <a
          href="#"
          onClick={handleArticleClick}
          className="inline-flex items-center text-[#1B4E9B] font-semibold hover:text-[#0A1D3B] transition-colors text-lg"
        >
          View All Articles
          <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Article Link Info Modal */}
      {showArticleModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowArticleModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#D9DFE9] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B]" />
            <div className="p-8 text-center">
              <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-[#1B4E9B]/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-[#1B4E9B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#0A1D3B] mb-3">Demo Site Notice</h3>
              <p className="text-[#6D7480] mb-6 leading-relaxed">
                On your real site, these article links will navigate to dedicated blog post pages. Each article will have its own URL for SEO purposes, improving search visibility and allowing search engines to index your content effectively.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowArticleModal(false)}
                className="px-8 py-3 bg-gradient-to-r from-[#1B4E9B] to-[#0A1D3B] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                Got it
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </SectionContainer>
  );
}

