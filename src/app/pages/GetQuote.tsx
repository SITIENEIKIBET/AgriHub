import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, CheckCircle2, User, Phone, Mail, MapPin, Package, FileText } from 'lucide-react';

export function GetQuote() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    farmSize: '',
    cropType: '',
    products: [] as string[],
    quantity: '',
    deliveryDate: '',
    additionalInfo: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const products = ['UREA (46-0-0)', 'DAP (18-46-0)', 'CAN (27-0-0)', 'NPK 17-17-17', 'NPK 23-23-0', 'Organic Compost'];
  const cropTypes = ['Maize', 'Wheat', 'Beans', 'Potatoes', 'Vegetables', 'Other'];

  const handleProductToggle = (product: string) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.includes(product)
        ? prev.products.filter((p) => p !== product)
        : [...prev.products, product],
    }));
  };

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const message = `
*NEW FERTILIZER QUOTE REQUEST - KITALE AGRIHUB*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Location: ${formData.location}
Farm Size: ${formData.farmSize} Acres
Crop Type: ${formData.cropType}

Products Needed:
${formData.products.join(", ")}

Quantity Required: ${formData.quantity} Bags
Preferred Delivery Date: ${formData.deliveryDate}

Additional Information:
${formData.additionalInfo}
`;

  const whatsappUrl = `https://wa.me/254792810370?text=${encodeURIComponent(
    message
  )}`;

  window.open(whatsappUrl, "_blank");

  setSubmitted(true);

  // RESET FORM
  setFormData({
    name: "",
    phone: "",
    email: "",
    location: "",
    farmSize: "",
    cropType: "",
    products: [],
    quantity: "",
    deliveryDate: "",
    additionalInfo: "",
  });
};
  if (submitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gradient-to-br from-[var(--agri-green-50)] to-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto px-4 text-center"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <div className="bg-gradient-to-br from-[var(--agri-green-500)] to-[var(--agri-green-700)] p-6 rounded-full inline-block mb-6">
              <CheckCircle2 className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Quote Request Received!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your interest! Our team will review your requirements and contact you within 2 hours with a personalized quote.
            </p>
            <div className="bg-[var(--agri-green-50)] rounded-xl p-6 mb-8">
              <p className="text-gray-700 mb-2">
                <strong>Name:</strong> {formData.name}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Phone:</strong> {formData.phone}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Products:</strong> {formData.products.join(', ')}
              </p>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white px-8 py-3 rounded-xl hover:shadow-lg transition-all duration-300"
            >
              Submit Another Quote
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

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
            <div className="inline-block mb-6">
              <ShoppingCart className="w-16 h-16 mx-auto text-[var(--gold)]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Get Your Free Quote</h1>
            <p className="text-xl text-white/90">
              Fill out the form below and our team will provide you with a customized quote within 1 hour
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-[var(--agri-green-50)] via-white to-[var(--agri-green-50)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Quote Request Form</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2 flex items-center gap-2">
                        <User className="w-5 h-5 text-[var(--agri-green-600)]" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                        placeholder="John Wekesa"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 flex items-center gap-2">
                        <Phone className="w-5 h-5 text-[var(--agri-green-600)]" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                        placeholder="+254 7** *** 580"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2 flex items-center gap-2">
                        <Mail className="w-5 h-5 text-[var(--agri-green-600)]" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-[var(--agri-green-600)]" />
                        Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                        placeholder="e.g., Kiminini, Endebess"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Farm Size (Acres) *
                      </label>
                      <input
                        type="number"
                        required
                        value={formData.farmSize}
                        onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                        placeholder="10"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Crop Type *
                      </label>
                      <select
                        required
                        value={formData.cropType}
                        onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                      >
                        <option value="">Select crop type</option>
                        {cropTypes.map((crop) => (
                          <option key={crop} value={crop}>
                            {crop}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-3 flex items-center gap-2">
                      <Package className="w-5 h-5 text-[var(--agri-green-600)]" />
                      Products Needed * (Select one or more)
                    </label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {products.map((product) => (
                        <label
                          key={product}
                          className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            formData.products.includes(product)
                              ? 'border-[var(--agri-green-600)] bg-[var(--agri-green-50)]'
                              : 'border-gray-200 hover:border-[var(--agri-green-300)]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.products.includes(product)}
                            onChange={() => handleProductToggle(product)}
                            className="w-5 h-5 text-[var(--agri-green-600)] rounded focus:ring-[var(--agri-green-500)]"
                          />
                          <span className="font-medium">{product}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Approximate Quantity (bags) *
                      </label>
                      <input
                        type="number"
                        required
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                        placeholder="20"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Preferred Delivery Date
                      </label>
                      <input
                        type="date"
                        value={formData.deliveryDate}
                        onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[var(--agri-green-600)]" />
                      Additional Information
                    </label>
                    <textarea
                      value={formData.additionalInfo}
                      onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--agri-green-500)] focus:border-transparent resize-none"
                      placeholder="Any specific requirements or questions?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white py-4 rounded-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 font-semibold text-lg"
                  >
                    Submit Quote Request
                  </button>
                </form>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-[var(--agri-green-600)] to-[var(--agri-green-700)] text-white rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6">Why Get a Quote?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span>Personalized pricing based on your exact needs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span>Expert product recommendations for your crops</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span>Bulk purchase discounts available</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span>Free delivery for orders above 50 bags</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span>Flexible payment options</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <a href="tel:+254720890763" className="flex items-center gap-3 text-gray-700 hover:text-[var(--agri-green-600)] transition-colors">
                    <Phone className="w-5 h-5 text-[var(--agri-green-600)]" />
                    <span>+254 720 890 763</span>
                  </a>
                  <a href="mailto:info@kitaleagrihub.co.ke" className="flex items-center gap-3 text-gray-700 hover:text-[var(--agri-green-600)] transition-colors">
                    <Mail className="w-5 h-5 text-[var(--agri-green-600)]" />
                    <span>info</span>
                  </a>
                  <div className="flex items-start gap-3 text-gray-700">
                    <MapPin className="w-5 h-5 text-[var(--agri-green-600)] mt-0.5" />
                    <span>Superstore Railways, Kitale Town<br />Trans Nzoia County</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-[var(--agri-green-50)] rounded-2xl p-6 text-center"
              >
                <p className="text-gray-700">
                  <strong>Response Time:</strong><br />
                  Within 1 hour during business hours
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}