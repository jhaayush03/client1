import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, 
  FiCalendar, 
  FiArrowRight,
  FiCheckCircle,
  FiDownload,
  FiEye
} from 'react-icons/fi';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const newsletters = [
    {
      id: 1,
      title: "March 2024 - Educational Excellence Newsletter",
      date: "2024-03-01",
      category: "monthly",
      description: "This month's highlights include our science fair success, upcoming workshops, and tips for academic excellence.",
      downloadUrl: "#",
      readUrl: "#"
    },
    {
      id: 2,
      title: "February 2024 - Student Success Stories",
      date: "2024-02-01",
      category: "monthly",
      description: "Celebrating our students' achievements and sharing inspiring success stories from our community.",
      downloadUrl: "#",
      readUrl: "#"
    },
    {
      id: 3,
      title: "Special Edition - University Preparation Guide",
      date: "2024-01-15",
      category: "special",
      description: "Comprehensive guide for students preparing for university applications and admissions.",
      downloadUrl: "#",
      readUrl: "#"
    },
    {
      id: 4,
      title: "January 2024 - New Year, New Opportunities",
      date: "2024-01-01",
      category: "monthly",
      description: "Kickstarting the new year with exciting programs, events, and educational opportunities.",
      downloadUrl: "#",
      readUrl: "#"
    },
    {
      id: 5,
      title: "December 2023 - Year in Review",
      date: "2023-12-01",
      category: "monthly",
      description: "A comprehensive look back at our achievements, events, and student successes throughout 2023.",
      downloadUrl: "#",
      readUrl: "#"
    },
    {
      id: 6,
      title: "Special Edition - Parent Engagement Guide",
      date: "2023-11-15",
      category: "special",
      description: "Essential tips and strategies for parents to support their children's educational journey.",
      downloadUrl: "#",
      readUrl: "#"
    }
  ];

  const filteredNewsletters = newsletters.filter(newsletter => 
    selectedCategory === 'all' || newsletter.category === selectedCategory
  );

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // In a real app, you would send this to your backend
      console.log('Subscribing email:', email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Stay Connected with Our Newsletter
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Get the latest updates on educational programs, events, student success stories, and valuable insights delivered directly to your inbox.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Join thousands of parents and students who receive our monthly newsletter with valuable educational content and updates.
              </p>
            </motion.div>

            {isSubscribed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8"
              >
                <div className="flex items-center">
                  <FiCheckCircle className="text-green-500 text-2xl mr-3" />
                  <div>
                    <h3 className="text-green-800 font-semibold">Successfully Subscribed!</h3>
                    <p className="text-green-700">Thank you for subscribing to our newsletter. You'll receive our next issue soon.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8"
            >
              <form onSubmit={handleSubscribe} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="privacy"
                    className="mt-1 mr-3"
                    required
                  />
                  <label htmlFor="privacy" className="text-sm text-gray-600">
                    I agree to receive email communications from Sage Education. I understand that I can unsubscribe at any time.
                  </label>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center"
                >
                  <FiMail className="mr-2" />
                  Subscribe to Newsletter
                </motion.button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What You'll Receive
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our newsletter is packed with valuable content designed to support your educational journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Monthly Updates",
                description: "Stay informed about upcoming events, workshops, and important announcements from our institution."
              },
              {
                title: "Educational Insights",
                description: "Expert tips, study strategies, and educational trends to help students excel academically."
              },
              {
                title: "Success Stories",
                description: "Inspiring stories from our students and alumni who have achieved remarkable success."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <FiMail className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Archive */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Newsletter Archive
                </h2>
                <p className="text-gray-600">
                  Browse through our past newsletters and educational content.
                </p>
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4 md:mt-0"
              >
                <option value="all">All Newsletters</option>
                <option value="monthly">Monthly Issues</option>
                <option value="special">Special Editions</option>
              </select>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNewsletters.map((newsletter, index) => (
              <motion.div
                key={newsletter.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group"
              >
                <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-6 flex items-center justify-center">
                  <FiMail className="text-white text-4xl" />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {newsletter.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {newsletter.description}
                    </p>
                  </div>

                  <div className="flex items-center text-sm text-gray-500">
                    <FiCalendar className="mr-2" />
                    {formatDate(newsletter.date)}
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      newsletter.category === 'monthly' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {newsletter.category === 'monthly' ? 'Monthly Issue' : 'Special Edition'}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 btn btn-outline text-sm py-2">
                      <FiEye className="mr-2" />
                      Read Online
                    </button>
                    <button className="flex-1 btn btn-primary text-sm py-2">
                      <FiDownload className="mr-2" />
                      Download PDF
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Don't Miss Out on Valuable Content
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our community and stay updated with the latest educational insights, events, and opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Contact Us
              </a>
              <a
                href="/events"
                className="btn btn-outline border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
              >
                View Events
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Newsletter; 