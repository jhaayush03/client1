import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiBookOpen, 
  FiUsers, 
  FiAward, 
  FiGlobe,
  FiTrendingUp,
  FiStar,
  FiCheckCircle,
  FiArrowRight,
  FiClock,
  FiTarget
} from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      id: 'primary',
      title: "Primary Education",
      subtitle: "Grades 1-5",
      description: "Foundation years focusing on core skills and character development",
      features: [
        "Core subjects: Math, Science, English, Arabic",
        "Character development and values education",
        "Creative arts and physical education",
        "Small class sizes for personalized attention",
        "Regular progress assessments and parent communication"
      ],
      duration: "Full Academic Year",
      price: "Contact for pricing",
      icon: FiBookOpen
    },
    {
      id: 'secondary',
      title: "Secondary Education",
      subtitle: "Grades 6-12",
      description: "Advanced learning with specialized subject tracks and career guidance",
      features: [
        "Comprehensive curriculum aligned with international standards",
        "Specialized subject tracks and electives",
        "University and career counseling",
        "Extracurricular activities and leadership programs",
        "Advanced placement and honors courses"
      ],
      duration: "Full Academic Year",
      price: "Contact for pricing",
      icon: FiUsers
    },
    {
      id: 'university',
      title: "University Preparation",
      subtitle: "Advanced Programs",
      description: "Comprehensive preparation for university admissions and academic success",
      features: [
        "SAT/ACT preparation courses",
        "University application guidance",
        "Personal statement and essay writing",
        "Interview preparation and mock sessions",
        "Scholarship application support"
      ],
      duration: "6-12 months",
      price: "Contact for pricing",
      icon: FiAward
    }
  ];

  const additionalServices = [
    {
      title: "Tutoring Services",
      description: "One-on-one and small group tutoring in all subjects",
      icon: FiTarget
    },
    {
      title: "Summer Programs",
      description: "Enrichment programs during summer break",
      icon: FiClock
    },
    {
      title: "Online Learning",
      description: "Virtual classes and digital learning resources",
      icon: FiGlobe
    },
    {
      title: "Special Needs Support",
      description: "Specialized programs for students with learning differences",
      icon: FiUsers
    }
  ];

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
              Our Educational Services
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive educational programs designed to meet the diverse needs of students at every stage of their academic journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core Educational Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From primary education to university preparation, we offer complete learning pathways designed for success.
            </p>
          </motion.div>

          <div className="space-y-12">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xl text-blue-600 font-medium mb-4">
                    {service.subtitle}
                  </p>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start">
                        <FiCheckCircle className="text-green-500 text-xl mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="flex items-center text-gray-600">
                      <FiClock className="mr-2" />
                      <span className="font-medium">{service.duration}</span>
                    </div>
                    <div className="text-lg font-semibold text-blue-600">
                      {service.price}
                    </div>
                  </div>
                </div>

                <div className={`bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 ${
                  index % 2 === 1 ? 'lg:col-start-1' : ''
                }`}>
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <service.icon className="text-white text-6xl" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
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
              Additional Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Supporting services to enhance your educational experience and meet specific learning needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our Services?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "Expert Faculty",
                    description: "Experienced educators with advanced degrees and specialized training"
                  },
                  {
                    title: "Personalized Approach",
                    description: "Individual attention and customized learning plans for each student"
                  },
                  {
                    title: "Proven Results",
                    description: "Consistent track record of academic success and university placements"
                  },
                  {
                    title: "Modern Facilities",
                    description: "State-of-the-art classrooms and learning resources"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-4 mt-1">
                      <FiCheckCircle className="text-white text-sm" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Success Statistics</h3>
              <div className="space-y-6">
                {[
                  { label: "Students Enrolled", value: "500+" },
                  { label: "Success Rate", value: "95%" },
                  { label: "University Acceptance", value: "98%" },
                  { label: "Parent Satisfaction", value: "99%" }
                ].map((stat, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-blue-100">{stat.label}</span>
                    <span className="text-2xl font-bold">{stat.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Contact us today to learn more about our programs and how we can help your child succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Contact Us Today
              </a>
              <a
                href="/events"
                className="btn btn-outline border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
              >
                View Upcoming Events
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services; 