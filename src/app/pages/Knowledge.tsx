import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Calendar, User, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'Maximizing Maize Yield in Trans Nzoia: A Complete Guide',
    category: 'Crop Management',
    author: 'John Kipchoge',
    date: 'May 28, 2026',
    readTime: '8 min read',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780652780/MAIZE_aburkb.jpg',
    excerpt: 'Learn the proven strategies for achieving 40+ bags per acre in Trans Nzoia County. From soil preparation to harvesting, we cover everything.',
    content: 'Detailed guide on maize cultivation...',
    featured: true,
  },
  {
    id: 2,
    title: 'Understanding NPK Ratios: Choosing the Right Fertilizer',
    category: 'Fertilizers',
    author: 'David Muoki',
    date: 'May 25, 2026',
    readTime: '6 min read',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780652544/Fertlizers_tpuhsv.png',
    excerpt: 'Confused about fertilizer ratios? This comprehensive guide breaks down NPK numbers and helps you select the perfect fertilizer for your crops.',
    content: 'NPK explanation...',
    featured: true,
  },
  {
    id: 3,
    title: 'Soil Testing: Why It Matters for Trans Nzoia Farmers',
    category: 'Soil Health',
    author: 'David Muoki',
    date: 'May 20, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800',
    excerpt: 'Discover how soil testing can save you money and increase yields by ensuring you apply exactly what your soil needs.',
    content: 'Soil testing guide...',
    featured: false,
  },
  {
    id: 4,
    title: 'Organic Farming Practices for Better Soil Health',
    category: 'Sustainable Farming',
    author: 'Sarah Wanjiru',
    date: 'May 15, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=800',
    excerpt: 'Explore sustainable organic practices that improve soil structure, increase beneficial microorganisms, and boost long-term productivity.',
    content: 'Organic farming methods...',
    featured: false,
  },
  {
    id: 5,
    title: 'Common Fertilizer Application Mistakes to Avoid',
    category: 'Best Practices',
    author: 'John Kipchoge',
    date: 'May 10, 2026',
    readTime: '6 min read',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780653227/Fertlizer_Application_yyijgy.jpg',
    excerpt: 'Are you making these costly mistakes? Learn the right techniques for fertilizer application to get maximum return on investment.',
    content: 'Common mistakes...',
    featured: false,
  },
  {
    id: 6,
    title: 'Maize Farming in Trans Nzoia: Seasonal Guide',
    category: 'Crop Management',
    author: 'John Kipchoge',
    date: 'May 5, 2026',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1565522734001-f00e62ec8424?w=800',
    excerpt: 'A month-by-month breakdown of maize cultivation practices optimized for our local climate and soil conditions.',
    content: 'Maize farming guide...',
    featured: false,
  },
];

const categories = ['All', 'Crop Management', 'Fertilizers', 'Soil Health', 'Sustainable Farming', 'Best Practices'];

export function Knowledge() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = filteredArticles.filter((a) => a.featured);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 bg-gradient-to-br from-[var(--agri-green-700)] via-[var(--agri-green-600)] to-[var(--agri-green-800)] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1505764706515-aa95265c5abc?w=1080)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-block mb-6">
              <BookOpen className="w-16 h-16 mx-auto text-[var(--gold)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Knowledge Center</h1>
            <p className="text-xl text-white/90">
              Expert agricultural insights, guides, and best practices for Trans Nzoia farmers
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm ${
                    selectedCategory === category
                      ? 'bg-[var(--agri-green-600)] text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {featuredArticles.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-[var(--agri-green-50)] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-[var(--agri-green-600)]" />
                Featured Articles
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[var(--gold)] text-white px-4 py-2 rounded-full text-sm font-semibold">
                        {article.category}
                      </span>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-2xl font-bold text-white mb-3 line-clamp-2">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-4 text-white/80 text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {article.date}
                        </span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-700 leading-relaxed mb-4">{article.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-600">
                        <User className="w-4 h-4" />
                        <span className="text-sm">{article.author}</span>
                      </div>
                      <button className="text-[var(--agri-green-600)] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {regularArticles.length > 0 && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-8"
              >
                <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularArticles.map((article, index) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer hover:-translate-y-2"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[var(--agri-green-600)] text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {article.date}
                        </span>
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-gray-600">
                          <User className="w-4 h-4" />
                          <span className="text-sm">{article.author}</span>
                        </div>
                        <button className="text-[var(--agri-green-600)] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                          Read
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </>
          )}

          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-600">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want Personalized Agricultural Advice?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Our expert agronomists are available for one-on-one consultations and farm visits
          </p>
          <a
            href="tel:+254712345678"
            className="inline-block bg-white text-[var(--agri-green-700)] px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
