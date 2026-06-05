import { motion } from 'motion/react';
import { Target, Eye, Heart, Award, Users, TrendingUp, MapPin, Clock } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Farmer-Centric',
      description: 'Every decision we make prioritizes the success and prosperity of our farming community',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'We source only certified, premium-grade fertilizers from trusted global manufacturers',
    },
    {
      icon: Users,
      title: 'Community Building',
      description: 'Beyond business, we invest in agricultural education and farmer empowerment programs',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Bringing the latest agricultural technology and practices to Trans Nzoia County',
    },
  ];

  const milestones = [
    { year: '2008', title: 'Founded', description: 'Started with a small shop in Kitale Town' },
    { year: '2012', title: 'Expansion', description: 'Opened distribution centers across Trans Nzoia' },
    { year: '2016', title: 'Recognition', description: 'Named "Best Agro-Dealer" in North Rift Region' },
    { year: '2020', title: 'Innovation', description: 'Launched soil testing and agronomist services' },
    { year: '2024', title: 'Growth', description: 'Serving 5,000+ farmers with 15+ product lines' },
  ];

  const team = [
    {
      name: 'John Kipchoge',
      role: 'Chief Agronomist',
      image: 'https://images.unsplash.com/photo-1596788068873-9ffd5cacd4c4?w=400',
      bio: '20+ years experience in maize and wheat production',
    },
    {
      name: 'Sarah Wanjiru',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1509100194014-d49809396daa?w=400',
      bio: 'Expert in supply chain and farmer relations',
    },
    {
      name: 'David Muoki',
      role: 'Soil Scientist',
      image: 'https://images.unsplash.com/photo-1615829949748-dbece8ce2e5c?w=400',
      bio: 'PhD in Soil Science, specializing in Trans Nzoia soils',
    },
  ];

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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Kitale AgriHub
            </h1>
            <p className="text-xl text-white/90">
              15+ years of empowering farmers in Trans Nzoia County with premium agricultural solutions
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded in 2008 in the heart of Kitale Town, Kitale AgriHub was born from a simple vision: to make premium agricultural inputs accessible to every farmer in Trans Nzoia County.
                </p>
                <p>
                  What started as a small shop on Superstore Railways and has grown into the region's most trusted agricultural solutions provider, serving over 5,000 farmers across Trans Nzoia and neighboring counties.
                </p>
                <p>
                  Our founder, a third-generation farmer from Cherangany, understood firsthand the challenges farmers face. This deep-rooted connection to agriculture drives everything we do - from product selection to customer service.
                </p>
                <p>
                  Today, we're more than a fertilizer dealer. We're agricultural partners, providing soil testing services, agronomist consultations, and educational workshops that empower farmers to make informed decisions and maximize their yields.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1741874299706-2b8e16839aaa?w=400"
                  alt="Farmer"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1565522734001-f00e62ec8424?w=400"
                  alt="Maize field"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=400"
                  alt="Agriculture"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover -mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1554402100-8d1d9f3dff80?w=400"
                  alt="Corn"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[var(--agri-green-50)] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-10 shadow-xl"
            >
              <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-4 rounded-xl inline-block mb-6">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To empower farmers in Trans Nzoia County with access to premium agricultural inputs, expert knowledge, and innovative solutions that drive sustainable productivity and prosperity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-10 shadow-xl"
            >
              <div className="bg-gradient-to-br from-[var(--gold)] to-[var(--gold-light)] p-4 rounded-xl inline-block mb-6">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                To be the North Rift's most trusted agricultural partner, recognized for transforming farming through quality products, innovation, and unwavering commitment to farmer success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Principles that guide every decision and interaction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-4 rounded-xl inline-block mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[var(--agri-green-700)] to-[var(--agri-green-900)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1551810080-3eb3be72d3f4?w=1080)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              15 years of growth, innovation, and service to Trans Nzoia farmers
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/20 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center`}>
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 inline-block">
                      <div className="flex items-center gap-4 mb-3">
                        <Clock className="w-6 h-6 text-[var(--gold)]" />
                        <span className="text-2xl font-bold text-[var(--gold)]">{milestone.year}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                      <p className="text-white/80">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="hidden md:block w-4 h-4 bg-[var(--gold)] rounded-full border-4 border-[var(--agri-green-800)] flex-shrink-0" />

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Experts
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to your agricultural success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-[var(--gold)]">{member.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MapPin className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Visit Our Store in Kitale
          </h2>
          <p className="text-xl text-white/90 mb-4">
            Superstore Railways, Kitale Town, Trans Nzoia County
          </p>
          <p className="text-lg text-white/80">
            Open Monday - Saturday: 8:00 AM - 6:00 PM | Sunday: 9:00 AM - 1:00 PM
          </p>
        </div>
      </section>
    </div>
  );
}
