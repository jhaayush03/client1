import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiBookOpen, 
  FiUsers, 
  FiClock, 
  FiMapPin, 
  FiArrowRight,
  FiFilter,
  FiSearch,
  FiStar
} from 'react-icons/fi';

const Workshops = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const workshops = [
    {
      id: 1,
      title: "Advanced Mathematics Workshop",
      instructor: "Dr. Ahmed Al-Rashid",
      date: "2024-03-20",
      time: "10:00 AM - 02:00 PM",
      location: "Room 201",
      category: "academic",
      description: "Deep dive into advanced mathematical concepts for high school students.",
      duration: "4 hours",
      capacity: 20,
      enrolled: 15,
      price: "AED 200",
      rating: 4.8,
      image: "math-workshop"
    },
    {
      id: 2,
      title: "Creative Writing Masterclass",
      instructor: "Ms. Sarah Johnson",
      date: "2024-03-22",
      time: "02:00 PM - 05:00 PM",
      location: "Library",
      category: "creative",
      description: "Develop your creative writing skills and storytelling techniques.",
      duration: "3 hours",
      capacity: 15,
      enrolled: 12,
      price: "AED 150",
      rating: 4.9,
      image: "writing-workshop"
    },
    {
      id: 3,
      title: "Science Lab Skills",
      instructor: "Dr. Fatima Hassan",
      date: "2024-03-25",
      time: "09:00 AM - 12:00 PM",
      location: "Science Lab",
      category: "practical",
      description: "Hands-on laboratory skills and scientific methodology.",
      duration: "3 hours",
      capacity: 12,
      enrolled: 8,
      price: "AED 250",
      rating: 4.7,
      image: "science-workshop"
    },
    {
      id: 4,
      title: "Public Speaking Confidence",
      instructor: "Mr. Michael Chen",
      date: "2024-03-28",
      time: "01:00 PM - 04:00 PM",
      location: "Auditorium",
      category: "skills",
      description: "Build confidence and master public speaking techniques.",
      duration: "3 hours",
      capacity: 25,
      enrolled: 18,
      price: "AED 180",
      rating: 4.6,
      image: "speaking-workshop"
    }
  ];

  const filteredWorkshops = workshops.filter(workshop => {
    const matchesFilter = filter === 'all' || workshop.category === filter;
    const matchesSearch = workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workshop.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workshop.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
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
              Educational Workshops
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Enhance your skills and knowledge through our specialized workshops led by expert instructors.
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
                  placeholder="Search workshops..."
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
                <option value="all">All Workshops</option>
                <option value="academic">Academic</option>
                <option value="creative">Creative</option>
                <option value="practical">Practical</option>
                <option value="skills">Skills</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Available Workshops
            </h2>
            <p className="text-gray-600">
              Choose from our diverse range of workshops designed to enhance your learning experience.
            </p>
          </motion.div>

          {filteredWorkshops.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No workshops found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWorkshops.map((workshop, index) => (
                <motion.div
                  key={workshop.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card group cursor-pointer"
                >
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-6 flex items-center justify-center">
                    <FiBookOpen className="text-white text-4xl" />
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {workshop.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {workshop.description}
                      </p>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <FiUsers className="mr-2" />
                        {workshop.instructor}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <FiClock className="mr-2" />
                        {formatDate(workshop.date)} • {workshop.time}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FiMapPin className="mr-2" />
                        {workshop.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FiClock className="mr-2" />
                        Duration: {workshop.duration}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <FiStar className="text-yellow-400 mr-1" />
                        <span className="text-sm font-medium">{workshop.rating}</span>
                      </div>
                      <span className="text-lg font-semibold text-blue-600">
                        {workshop.price}
                      </span>
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                          workshop.category === 'academic' ? 'bg-blue-100 text-blue-800' :
                          workshop.category === 'creative' ? 'bg-green-100 text-green-800' :
                          workshop.category === 'practical' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          {workshop.category.charAt(0).toUpperCase() + workshop.category.slice(1)}
                        </span>
                        <span className="text-sm text-gray-500">
                          {workshop.enrolled}/{workshop.capacity} enrolled
                        </span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(workshop.enrolled / workshop.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <button className="w-full btn btn-primary mt-4">
                      Enroll Now
                      <FiArrowRight className="ml-2" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Workshop Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Attend Our Workshops?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our workshops provide hands-on learning experiences designed to enhance your academic and personal development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Instructors",
                description: "Learn from experienced educators and industry professionals who are passionate about teaching."
              },
              {
                title: "Small Group Learning",
                description: "Intimate class sizes ensure personalized attention and interactive learning experiences."
              },
              {
                title: "Practical Skills",
                description: "Focus on real-world applications and hands-on practice to build confidence and competence."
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
                  <FiStar className="text-white text-2xl" />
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
              Ready to Enhance Your Skills?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our workshops and take your learning to the next level with expert guidance and hands-on experience.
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
                View All Events
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Workshops; 