import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiCalendar, 
  FiUser, 
  FiClock, 
  FiArrowRight,
  FiSearch,
  FiFilter
} from 'react-icons/fi';

const Blogs = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const blogs = [
    {
      id: 1,
      title: "The Future of Education: Embracing Technology in Learning",
      author: "Dr. Sarah Johnson",
      date: "2024-03-10",
      readTime: "5 min read",
      category: "technology",
      excerpt: "Explore how technology is transforming the educational landscape and what it means for students and teachers alike.",
      image: "tech-education",
      featured: true
    },
    {
      id: 2,
      title: "Effective Study Techniques for High School Students",
      author: "Ahmed Al-Rashid",
      date: "2024-03-08",
      readTime: "4 min read",
      category: "study-tips",
      excerpt: "Discover proven study methods that can help high school students improve their academic performance and retention.",
      image: "study-tips",
      featured: false
    },
    {
      id: 3,
      title: "Building Confidence in Public Speaking",
      author: "Michael Chen",
      date: "2024-03-05",
      readTime: "6 min read",
      category: "skills",
      excerpt: "Learn practical strategies to overcome public speaking anxiety and deliver confident presentations.",
      image: "public-speaking",
      featured: false
    },
    {
      id: 4,
      title: "The Importance of Parent-Teacher Communication",
      author: "Fatima Hassan",
      date: "2024-03-03",
      readTime: "3 min read",
      category: "parenting",
      excerpt: "How effective communication between parents and teachers can significantly impact a child's educational success.",
      image: "parent-teacher",
      featured: false
    },
    {
      id: 5,
      title: "Preparing for University: A Complete Guide",
      author: "Dr. Sarah Johnson",
      date: "2024-02-28",
      readTime: "8 min read",
      category: "university",
      excerpt: "Everything students need to know about preparing for university life, from applications to campus readiness.",
      image: "university-prep",
      featured: false
    },
    {
      id: 6,
      title: "Creative Writing: Unlocking Your Child's Imagination",
      author: "Sarah Johnson",
      date: "2024-02-25",
      readTime: "4 min read",
      category: "creative",
      excerpt: "Tips and techniques to encourage creative writing skills in children and foster a love for storytelling.",
      image: "creative-writing",
      featured: false
    }
  ];

  const filteredBlogs = blogs.filter(blog => {
    const matchesFilter = filter === 'all' || blog.category === filter;
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const featuredBlog = blogs.find(blog => blog.featured);
  const regularBlogs = filteredBlogs.filter(blog => !blog.featured);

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
              Educational Insights & Articles
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Stay informed with the latest educational trends, tips, and insights from our expert educators and industry professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="technology">Technology</option>
                <option value="study-tips">Study Tips</option>
                <option value="skills">Skills Development</option>
                <option value="parenting">Parenting</option>
                <option value="university">University Prep</option>
                <option value="creative">Creative Learning</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blog */}
      {featuredBlog && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Featured Article
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 mb-4">
                    Featured
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {featuredBlog.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredBlog.excerpt}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-6">
                    <FiUser className="mr-2" />
                    <span className="mr-4">{featuredBlog.author}</span>
                    <FiCalendar className="mr-2" />
                    <span className="mr-4">{formatDate(featuredBlog.date)}</span>
                    <FiClock className="mr-2" />
                    <span>{featuredBlog.readTime}</span>
                  </div>

                  <button className="btn btn-primary">
                    Read Full Article
                    <FiArrowRight className="ml-2" />
                  </button>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl aspect-video flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-6xl mb-4">📚</div>
                    <p className="text-lg">Featured Article</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Latest Articles
            </h2>
            <p className="text-gray-600">
              Explore our collection of educational articles and insights.
            </p>
          </motion.div>

          {regularBlogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularBlogs.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card group cursor-pointer"
                >
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-6 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl mb-2">📖</div>
                      <p className="text-sm">Article</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center text-sm text-gray-500">
                      <FiUser className="mr-2" />
                      <span className="mr-4">{blog.author}</span>
                      <FiCalendar className="mr-2" />
                      <span className="mr-4">{formatDate(blog.date)}</span>
                      <FiClock className="mr-2" />
                      <span>{blog.readTime}</span>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        blog.category === 'technology' ? 'bg-blue-100 text-blue-800' :
                        blog.category === 'study-tips' ? 'bg-green-100 text-green-800' :
                        blog.category === 'skills' ? 'bg-purple-100 text-purple-800' :
                        blog.category === 'parenting' ? 'bg-orange-100 text-orange-800' :
                        blog.category === 'university' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {blog.category.replace('-', ' ').charAt(0).toUpperCase() + blog.category.replace('-', ' ').slice(1)}
                      </span>
                    </div>

                    <button className="w-full btn btn-outline mt-4">
                      Read More
                      <FiArrowRight className="ml-2" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Stay Updated with Our Latest Articles
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and receive the latest educational insights, tips, and articles directly in your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="btn btn-primary px-8 py-3">
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-gray-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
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
              Ready to Learn More?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Explore our educational programs and discover how we can help you or your child achieve academic success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/services"
                className="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Explore Programs
              </a>
              <a
                href="/contact"
                className="btn btn-outline border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blogs; 