import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const message = `
*NEW CONTACT MESSAGE - KITALE AGRIHUB*

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}
`;

  const whatsappUrl = `https://wa.me/+254 720 890763?text=${encodeURIComponent(
    message
  )}`;

  window.open(whatsappUrl, "_blank");

  setSubmitted(true);

  // clear success message after 5 seconds (your original logic kept)
  setTimeout(() => setSubmitted(false), 5000);

  // OPTIONAL: reset form after sending (recommended)
  setFormData({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
};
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
            <p className="text-xl text-white/90">
              We're here to help! Reach out to us for any questions, quotes, or agricultural advice
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Send Us a Message</h2>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[var(--agri-green-50)] border border-[var(--agri-green-200)] rounded-xl p-4 mb-6 flex items-center gap-3"
                >
                  <MessageCircle className="w-6 h-6 text-[var(--agri-green-600)]" />
                  <span className="text-[var(--agri-green-700)]">
                    Thank you! Your request has been received successfully. We’ll respond shortly.
                  </span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                    placeholder="John Wekesa"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                      placeholder="+254 *** *** 580"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Subject *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                    placeholder="What can we help you with?"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Message *</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white py-4 rounded-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 font-semibold flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 group">
                    <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                      <a href="tel:+254 720 890763" className="text-gray-600 hover:text-[var(--agri-green-600)] transition-colors">
                        +254 720 890763
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Mon-Sat: 8:00 AM - 6:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                      <a href="mailto:info@kitaleagrihub.co.ke" className="text-gray-600 hover:text-[var(--agri-green-600)] transition-colors">
                        info@kitaleagrihub.co.ke
                      </a>
                      <p className="text-sm text-gray-500 mt-1">We reply Instantly</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                      <p className="text-gray-600">
                        Superstore Railways, Kitale Town<br />
                        Trans Nzoia County, Kenya
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group">
                    <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-4 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                      <p className="text-gray-600">
                        Monday - Saturday: 8:00 AM - 6:00 PM<br />
                        Sunday: 9:00 AM - 1:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[var(--agri-green-600)] to-[var(--agri-green-700)] rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">WhatsApp Support</h3>
                <p className="text-white/90 mb-6">
                  Get instant responses to your questions via WhatsApp
                </p>
                <a
                  href="https://wa.me/+254720890763?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-[var(--agri-green-700)] px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="bg-gray-100 hover:bg-[var(--agri-green-600)] hover:text-white p-3 rounded-xl transition-all duration-300 group"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="bg-gray-100 hover:bg-[var(--agri-green-600)] hover:text-white p-3 rounded-xl transition-all duration-300 group"
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="bg-gray-100 hover:bg-[var(--agri-green-600)] hover:text-white p-3 rounded-xl transition-all duration-300 group"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="#"
                    className="bg-gray-100 hover:bg-[var(--agri-green-600)] hover:text-white p-3 rounded-xl transition-all duration-300 group"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Us</h2>
            <p className="text-gray-600">Visit our store in the heart of Kitale Town Superstore Railways</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7573!2d35.0!3d1.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMDAnMDAuMCJOIDM1wrAwMCcwMC4wIkU!5e0!3m2!1sen!2ske!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kitale AgriHub Location"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
