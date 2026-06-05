import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, CheckCircle2, Leaf, TrendingUp, Shield } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'UREA',
    formula: '46-0-0',
    category: 'Nitrogen',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648752/Falcon_UREA_gznvxy.jpg',
    price: 'KES 3,500/50kg',
    description: 'High nitrogen content fertilizer perfect for rapid vegetative growth and lush green foliage.',
    benefits: ['46% Nitrogen content', 'Quick release', 'Ideal for top dressing', 'Cost-effective'],
    application: 'Apply 2-3 bags per acre during vegetative stage',
    suitable: ['Maize', 'Wheat', 'Sugarcane', 'Tea'],
  },
  {
    id: 2,
    name: 'DAP',
    formula: '18-46-0',
    category: 'Phosphorus',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648752/Falcon-DAP-50kg_ddzzrk.jpg',
    price: 'KES 4100/50kg',
    description: 'Di-Ammonium Phosphate is essential for strong root development and early plant establishment.',
    benefits: ['High phosphorus', 'Root development', 'Early vigor', 'Proven results'],
    application: 'Apply at planting, 1-2 bags per acre mixed in soil',
    suitable: ['Maize', 'Beans', 'Potatoes', 'Coffee'],
  },
  {
    id: 3,
    name: 'CAN',
    formula: '27-0-0',
    category: 'Nitrogen',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648751/Falcon_CAN_ozbfic.jpg',
    price: 'KES 3,400/50kg',
    description: 'Calcium Ammonium Nitrate provides both nitrogen and calcium for healthy crop growth.',
    benefits: ['27% Nitrogen', 'Calcium boost', 'Reduces soil acidity', 'Versatile application'],
    application: '2-3 bags per acre during growth stages',
    suitable: ['Maize', 'Wheat', 'Vegetables', 'Pasture'],
  },
  {
    id: 4,
    name: 'NPK 17-17-17',
    formula: '17-17-17',
    category: 'Balanced',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780650763/NPK_1717_vz3sfs.jpg',
    price: 'KES 3,200/50kg',
    description: 'Balanced nutrition providing equal proportions of Nitrogen, Phosphorus, and Potassium.',
    benefits: ['Balanced nutrition', 'All growth stages', 'Complete formula', 'Enhanced yield'],
    application: '1-2 bags per acre at planting and top dressing',
    suitable: ['All crops', 'Vegetables', 'Fruits', 'Flowers'],
  },
  {
    id: 5,
    name: 'NPK 23-23-0',
    formula: '23-23-0',
    category: 'Balanced',
    image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648751/NPK_Falcon_ehsaya.jpg',
    price: 'KES 3400/50kg',
    description: 'High N-P blend perfect for cereals and crops requiring strong vegetative growth and root systems.',
    benefits: ['High N-P ratio', 'Cereal specialist', 'Early vigor', 'Improved establishment'],
    application: 'Basal application at 1.5-2 bags per acre',
    suitable: ['Maize', 'Wheat', 'Barley', 'Rice'],
  },
  {
    id: 6,
    name: 'Organic Compost',
    formula: 'Organic',
    category: 'Organic',
    image: 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=600',
    price: 'KES 1,000/20kg',
    description: 'Premium organic compost enriched with beneficial microorganisms for soil health.',
    benefits: ['Soil structure', 'Microbial activity', 'Water retention', 'Sustainable farming'],
    application: '10-15 bags per acre, mix with topsoil',
    suitable: ['All crops', 'Vegetables', 'Fruits', 'Organic farming'],
  },
];

const categories = ['All', 'Nitrogen', 'Phosphorus', 'Balanced', 'Organic'];

export function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 bg-gradient-to-br from-[var(--agri-green-700)] via-[var(--agri-green-600)] to-[var(--agri-green-800)] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1565522734001-f00e62ec8424?w=1080)`,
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Premium Fertilizer Solutions
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Scientifically formulated fertilizers for maximum yield and soil health in Trans Nzoia County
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
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-3 flex-wrap justify-center">
              <Filter className="w-5 h-5 text-gray-500" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-lg transition-all duration-300 ${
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

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No products found matching your criteria. Call us for more inquiries.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedProduct(product)}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:-translate-y-2"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-[var(--agri-green-700)]">
                        {product.formula}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-[var(--agri-green-600)] text-white px-3 py-1 rounded-full text-sm">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-[var(--agri-green-600)] font-semibold text-lg mb-4">
                      {product.price}
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {product.description}
                    </p>
                    <div className="space-y-2 mb-6">
                      {product.benefits.slice(0, 3).map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[var(--agri-green-600)] flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-80">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/20 transition-colors"
              >
                ✕
              </button>
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="text-4xl font-bold text-white mb-2">
                  {selectedProduct.name}
                </h2>
                <p className="text-xl text-white/90">{selectedProduct.formula}</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Product Details</h3>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {selectedProduct.description}
                  </p>
                  <div className="bg-[var(--agri-green-50)] rounded-xl p-6 mb-6">
                    <p className="text-3xl font-bold text-[var(--agri-green-700)]">
                      {selectedProduct.price}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Per 50kg bag (standard)</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Leaf className="w-6 h-6 text-[var(--agri-green-600)]" />
                    Key Benefits
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {selectedProduct.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[var(--agri-green-600)] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-[var(--agri-green-600)]" />
                    Application Guide
                  </h3>
                  <p className="text-gray-700 bg-gray-50 rounded-xl p-4 mb-6">
                    {selectedProduct.application}
                  </p>

                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-[var(--agri-green-600)]" />
                    Suitable For
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.suitable.map((crop, i) => (
                      <span
                        key={i}
                        className="bg-[var(--agri-green-100)] text-[var(--agri-green-700)] px-4 py-2 rounded-full text-sm font-medium"
                      >
                        {crop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button className="flex-1 bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white py-4 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold">
                  Order Now
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-8 py-4 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <section className="py-16 bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Help Choosing the Right Fertilizer?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Our agronomists are ready to provide personalized recommendations based on your soil type and crops
          </p>
          <a
            href="tel:+254720890763"
            className="inline-block bg-white text-[var(--agri-green-700)] px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold"
          >
            Call +254 720 890 763
          </a>
        </div>
      </section>
    </div>
  );
}
