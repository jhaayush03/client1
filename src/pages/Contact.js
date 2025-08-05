import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiClock, 
  FiSend,
  FiUser,
  FiBookOpen,
  FiHome,
  FiCheckCircle
} from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    studentEmail: '',
    phoneNumber: '',
    parentsName: '',
    parentsPhone: '',
    class: '',
    address: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }
    
    if (!formData.studentEmail.trim()) {
      newErrors.studentEmail = 'Student email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.studentEmail)) {
      newErrors.studentEmail = 'Please enter a valid email address';
    }
    
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    
    if (!formData.parentsName.trim()) {
      newErrors.parentsName = 'Parents name is required';
    }
    
    if (!formData.parentsPhone.trim()) {
      newErrors.parentsPhone = 'Parents phone number is required';
    }
    
    if (!formData.class.trim()) {
      newErrors.class = 'Class/Grade is required';
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Simulate form submission
      try {
        // In a real application, you would send this data to your backend
        console.log('Form submitted:', formData);
        
        // Store in localStorage for demo purposes
        const existingData = JSON.parse(localStorage.getItem('studentRegistrations') || '[]');
        const newRegistration = {
          ...formData,
          id: Date.now(),
          submittedAt: new Date().toISOString()
        };
        localStorage.setItem('studentRegistrations', JSON.stringify([...existingData, newRegistration]));
        
        setIsSubmitted(true);
        setFormData({
          studentName: '',
          studentEmail: '',
          phoneNumber: '',
          parentsName: '',
          parentsPhone: '',
          class: '',
          address: '',
          message: ''
        });
        
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } catch (error) {
        console.error('Error submitting form:', error);
      }
    }
  };

  const contactInfo = [
    {
      icon: FiMapPin,
      title: "Visit Us",
      details: "123 Education Street, Dubai, UAE",
      description: "Main Campus"
    },
    {
      icon: FiPhone,
      title: "Call Us",
      details: "+971 4 123 4567",
      description: "Mon-Fri 8AM-6PM"
    },
    {
      icon: FiMail,
      title: "Email Us",
      details: "info@sageeducation.ae",
      description: "We'll respond within 24 hours"
    },
    {
      icon: FiClock,
      title: "Office Hours",
      details: "Monday - Friday",
      description: "8:00 AM - 6:00 PM"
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
              Get in Touch
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Ready to start your educational journey? Contact us today and let's discuss how we can help you achieve your academic goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-lg text-blue-600 font-medium mb-1">
                  {info.details}
                </p>
                <p className="text-gray-600">
                  {info.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-gray-50">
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
                Student Registration Form
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Complete the form below to register for our educational programs. We'll get back to you within 24 hours.
              </p>
            </motion.div>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8"
              >
                <div className="flex items-center">
                  <FiCheckCircle className="text-green-500 text-2xl mr-3" />
                  <div>
                    <h3 className="text-green-800 font-semibold">Registration Submitted Successfully!</h3>
                    <p className="text-green-700">Thank you for your interest. We'll contact you soon with more information.</p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Student Information */}
                <div className="md:col-span-2">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <FiUser className="mr-2 text-blue-600" />
                    Student Information
                  </h3>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.studentName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter student's full name"
                  />
                  {errors.studentName && (
                    <p className="text-red-500 text-sm mt-1">{errors.studentName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student Email *
                  </label>
                  <input
                    type="email"
                    name="studentEmail"
                    value={formData.studentEmail}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.studentEmail ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="student@email.com"
                  />
                  {errors.studentEmail && (
                    <p className="text-red-500 text-sm mt-1">{errors.studentEmail}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+971 50 123 4567"
                  />
                  {errors.phoneNumber && (
                    <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class/Grade *
                  </label>
                  <select
                    name="class"
                    value={formData.class}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.class ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Class/Grade</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 2">Grade 2</option>
                    <option value="Grade 3">Grade 3</option>
                    <option value="Grade 4">Grade 4</option>
                    <option value="Grade 5">Grade 5</option>
                    <option value="Grade 6">Grade 6</option>
                    <option value="Grade 7">Grade 7</option>
                    <option value="Grade 8">Grade 8</option>
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12">Grade 12</option>
                    <option value="University Preparation">University Preparation</option>
                  </select>
                  {errors.class && (
                    <p className="text-red-500 text-sm mt-1">{errors.class}</p>
                  )}
                </div>

                {/* Parent Information */}
                <div className="md:col-span-2">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <FiUser className="mr-2 text-blue-600" />
                    Parent/Guardian Information
                  </h3>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Name *
                  </label>
                  <input
                    type="text"
                    name="parentsName"
                    value={formData.parentsName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.parentsName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter parent's full name"
                  />
                  {errors.parentsName && (
                    <p className="text-red-500 text-sm mt-1">{errors.parentsName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parent/Guardian Phone *
                  </label>
                  <input
                    type="tel"
                    name="parentsPhone"
                    value={formData.parentsPhone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.parentsPhone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+971 50 123 4567"
                  />
                  {errors.parentsPhone && (
                    <p className="text-red-500 text-sm mt-1">{errors.parentsPhone}</p>
                  )}
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your complete address"
                  />
                  {errors.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                  )}
                </div>

                {/* Additional Message */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us about your educational goals, any specific requirements, or questions you may have..."
                  />
                </div>

                {/* Submit Button */}
                <div className="md:col-span-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center"
                  >
                    <FiSend className="mr-2" />
                    Submit Registration
                  </motion.button>
                </div>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Find Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visit our campus and experience our world-class educational facilities.
            </p>
          </motion.div>

          <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <FiMapPin className="text-gray-400 text-6xl mx-auto mb-4" />
              <p className="text-gray-600 text-lg">
                Interactive Map Coming Soon
              </p>
              <p className="text-gray-500">
                123 Education Street, Dubai, UAE
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 