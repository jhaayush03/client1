import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiTarget, 
  FiEye, 
  FiAward, 
  FiUsers, 
  FiBookOpen,
  FiGlobe,
  FiTrendingUp,
  FiStar,
  FiCheckCircle
} from 'react-icons/fi';

const About = () => {
  const values = [
    {
      icon: FiTarget,
      title: "Excellence",
      description: "We strive for academic excellence in everything we do, setting high standards for our students and ourselves."
    },
    {
      icon: FiUsers,
      title: "Community",
      description: "Building a supportive community where every student feels valued, heard, and empowered to succeed."
    },
    {
      icon: FiGlobe,
      title: "Innovation",
      description: "Embracing innovative teaching methods and technologies to prepare students for the future."
    },
    {
      icon: FiBookOpen,
      title: "Integrity",
      description: "Maintaining the highest standards of integrity, honesty, and ethical behavior in all our interactions."
    }
  ];

  const achievements = [
    { number: "500+", label: "Students Enrolled", icon: FiUsers },
    { number: "95%", label: "Success Rate", icon: FiTrendingUp },
    { number: "50+", label: "Expert Teachers", icon: FiStar },
    { number: "15+", label: "Years Experience", icon: FiAward }
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Principal & Academic Director",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400",
      bio: "With over 20 years of experience in education, Dr. Johnson leads our institution with passion and expertise."
    },
    {
      name: "Ahmed Al-Rashid",
      role: "Head of Mathematics",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      bio: "Specializing in advanced mathematics and university preparation programs."
    },
    {
      name: "Fatima Hassan",
      role: "Head of Science",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      bio: "Leading our science department with innovative teaching methodologies."
    },
    {
      name: "Michael Chen",
      role: "Head of English",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      bio: "Expert in English literature and language development programs."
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
              About Sage Education
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Empowering students for academic excellence and future success through innovative education and personalized learning experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                <FiTarget className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To provide exceptional educational experiences that inspire students to reach their full potential, 
                fostering critical thinking, creativity, and a lifelong love for learning. We are committed to 
                preparing students for success in an ever-changing global landscape.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through personalized attention, innovative teaching methods, and a supportive community, 
                we create an environment where every student can thrive academically and personally.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                <FiEye className="text-white text-2xl" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To be the leading educational institution in the region, recognized for academic excellence, 
                innovative teaching practices, and the development of well-rounded, globally-minded individuals 
                who are prepared to make meaningful contributions to society.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We envision a future where our graduates are not only academically accomplished but also 
                compassionate, ethical, and equipped with the skills needed to navigate and succeed in 
                an increasingly complex world.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape the educational experience we provide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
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
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence and the success of our students.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="text-white text-2xl" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced educators and professionals dedicated to your child's academic success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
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
                Our Story
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Founded in 2008, Sage Education began with a simple yet powerful vision: to create an 
                educational environment where every student could thrive and reach their full potential. 
                What started as a small learning center has grown into one of the region's most respected 
                educational institutions.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Over the years, we have continuously evolved our teaching methodologies, embraced new 
                technologies, and expanded our programs to meet the changing needs of our students and 
                the demands of the modern world.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we are proud to have helped thousands of students achieve their academic goals 
                and prepare for successful futures. Our commitment to excellence, innovation, and 
                personalized learning remains at the heart of everything we do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Why Choose Sage Education?</h3>
                <ul className="space-y-3">
                  {[
                    "Proven track record of academic excellence",
                    "Experienced and dedicated faculty",
                    "Personalized learning approach",
                    "Comprehensive curriculum",
                    "Modern facilities and resources",
                    "Strong community support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <FiCheckCircle className="text-green-400 mr-3 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
              Join Our Educational Community
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Be part of a community that values excellence, innovation, and the success of every student.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                Get Started Today
              </a>
              <a
                href="/services"
                className="btn btn-outline border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
              >
                Explore Programs
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About; 