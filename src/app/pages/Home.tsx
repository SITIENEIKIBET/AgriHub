import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Users,
  Award,
  Star,
  Sprout,
  ShieldCheck,
  Zap,
  Heart,
} from 'lucide-react';

const heroImages = [
  'https://images.unsplash.com/photo-1554402100-8d1d9f3dff80?w=1080',
  'https://images.unsplash.com/photo-1565522734001-f00e62ec8424?w=1080',
  'https://images.unsplash.com/photo-1505764706515-aa95265c5abc?w=1080',
  'https://images.unsplash.com/photo-1551810080-3eb3be72d3f4?w=1080',
];

export function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { icon: Users, value: '5,000+', label: 'Happy Farmers' },
    { icon: TrendingUp, value: '40%', label: 'Yield Increase' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Star, value: '4.9/5', label: 'Customer Rating' },
  ];

  const features = [
    {
      icon: Sprout,
      title: 'Premium Quality',
      description: 'Certified fertilizers from trusted global manufacturers',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: ShieldCheck,
      title: 'Guaranteed Results',
      description: 'Proven formulations for Trans Nzoia soil conditions',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Same-day delivery across Kitale and surrounding areas',
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      icon: Heart,
      title: 'Expert Support',
      description: 'Agronomist guidance and soil testing services',
      color: 'from-red-400 to-red-600',
    },
  ];

  const products = [
    {
      name: 'UREA',
      formula: '46-0-0',
      image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648752/Falcon_UREA_gznvxy.jpg',
      description: 'High nitrogen content for rapid growth',
    },
    {
      name: 'DAP',
      formula: '18-46-0',
      image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648752/Falcon-DAP-50kg_ddzzrk.jpg',
      description: 'Perfect for root development',
    },
    {
      name: 'CAN',
      formula: '27-0-0',
      image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780648751/Falcon_CAN_ozbfic.jpg',
      description: 'Ideal for top dressing maize',
    },
    {
      name: 'NPK',
      formula: '17-17-17',
      image: 'https://res.cloudinary.com/dcw0cofr9/image/upload/v1780650763/NPK_1717_vz3sfs.jpg',
      description: 'Balanced nutrition for all crops',
    },
  ];

  const testimonials = [
    {
      name: 'John Wekesa',
      location: 'Kiminini, Trans Nzoia',
      image: 'https://images.unsplash.com/photo-1741874299706-2b8e16839aaa?w=200',
      rating: 5,
      text: 'My maize yield increased by 45% after switching to Kitale AgriHub fertilizers. Their agronomists helped me understand my soil better.',
    },
    {
      name: 'Grace Chebet',
      location: 'Endebess',
      image: 'https://images.unsplash.com/photo-1509100194014-d49809396daa?w=200',
      rating: 5,
      text: 'Reliable delivery and quality products. I have been buying from them for 3 years now. Highly recommend!',
    },
    {
      name: 'Peter Kiptoo',
      location: 'Kitale Town',
      image: 'https://images.unsplash.com/photo-1596788068873-9ffd5cacd4c4?w=200',
      rating: 5,
      text: 'The knowledge they share through workshops has transformed how I farm. Not just selling fertilizers, but building farmers.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((img, index) => (
            <motion.div
              key={img}
              initial={{ opacity: 0 }}
              animate={{
                opacity: index === currentImageIndex ? 1 : 0,
              }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${img})`,
                  transform: `scale(${index === currentImageIndex ? 1.05 : 1})`,
                  transition: 'transform 5s ease-out',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            </motion.div>
          ))}
        </div>

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block mb-6"
              >
                <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full text-sm font-medium">
                  🌾 Trusted by 5,000+ Farmers in Trans Nzoia
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
              >
                Grow Your
                <span className="block bg-gradient-to-r from-[var(--agri-green-400)] to-[var(--gold)] bg-clip-text text-transparent">
                  Harvest Potential
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed"
              >
                Premium fertilizers and agricultural solutions tailored for the rich soils of Trans Nzoia County. Expert guidance, proven results.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/products"
                  className="bg-gradient-to-r from-[var(--agri-green-500)] to-[var(--agri-green-600)] text-white px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <span className="text-lg">Explore Products</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/quote"
                  className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <span className="text-lg">Get Free Quote</span>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/70 text-sm"
          >
            ↓ Scroll to explore
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-gradient-to-br from-[var(--agri-green-50)] to-[var(--agri-green-100)] p-4 rounded-2xl inline-block mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-[var(--agri-green-600)]" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-[var(--agri-green-700)] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[var(--agri-green-50)] via-white to-[var(--agri-green-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Farmers Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              More than just fertilizers - we're your partner in agricultural success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quality fertilizers designed for maximum yield
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full inline-block text-white text-sm mb-2">
                      {product.formula}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{product.name}</h3>
                  </div>
                </div>
                <p className="text-gray-600">{product.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-[var(--agri-green-600)] hover:text-[var(--agri-green-700)] font-semibold group"
            >
              View All Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[var(--agri-green-700)] to-[var(--agri-green-900)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1565522734001-f00e62ec8424?w=1080)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our Farmers Say
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Real results from real farmers across Trans Nzoia County
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-white/70">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Farm?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get a personalized quote and expert recommendations for your farm today
            </p>
            <Link
              to="/quote"
              className="inline-flex items-center gap-3 bg-white text-[var(--agri-green-700)] px-8 py-4 rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold"
            >
              <span>Get Your Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
