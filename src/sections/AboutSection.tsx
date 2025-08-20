import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Shield, Users, Globe, Award, Heart, Zap } from 'lucide-react';

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const stats = [
    { icon: Users, value: '50,000+', label: 'Active Patients' },
    { icon: Shield, value: '99.9%', label: 'Security Rate' },
    { icon: Globe, value: '25+', label: 'Countries' },
    { icon: Award, value: '15+', label: 'Healthcare Awards' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-gradient-to-b from-white to-green-50">
      <motion.div
        style={{ scale, opacity }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-100 to-blue-100 px-4 py-2 rounded-full mb-4">
            <Heart className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">About SehatSecure</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Revolutionizing Healthcare
            <span className="gradient-text block">Data Management</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At SehatSecure, we believe in making healthcare data seamless, secure, and patient-first. 
            Our platform empowers individuals to carry their health records safely wherever they go.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-100 rounded-2xl">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Unmatched Security</h3>
                  <p className="text-gray-600">
                    Built with enterprise-grade encryption and blockchain technology to ensure 
                    your medical data remains completely private and secure.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-100 rounded-2xl">
                  <Zap className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Access</h3>
                  <p className="text-gray-600">
                    Emergency situations require immediate access to critical health information. 
                    Our platform ensures healthcare providers can access vital data instantly.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-100 rounded-2xl">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Patient-First Approach</h3>
                  <p className="text-gray-600">
                    You maintain complete control over your medical data. Decide who can access 
                    what information and when, putting you in charge of your healthcare journey.
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl text-white"
            >
              <h4 className="text-lg font-bold mb-2">Our Mission</h4>
              <p className="opacity-90">
                "To bridge the gap between patients and providers with cutting-edge solutions 
                built on trust, technology, and transparency."
              </p>
            </motion.div>
          </motion.div>

          {/* Right Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl medical-shadow">
              {/* Medical Dashboard Mockup */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-gray-900">Patient Dashboard</h4>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full" />
                    <div className="w-3 h-3 bg-blue-400 rounded-full" />
                    <div className="w-3 h-3 bg-purple-400 rounded-full" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-2xl">
                    <div className="text-2xl font-bold text-green-600">98%</div>
                    <div className="text-sm text-green-700">Health Score</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-2xl">
                    <div className="text-2xl font-bold text-blue-600">24/7</div>
                    <div className="text-sm text-blue-700">Monitoring</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-4 bg-gradient-to-r from-green-200 to-green-300 rounded-full" />
                  <div className="h-4 bg-gradient-to-r from-blue-200 to-blue-300 rounded-full w-4/5" />
                  <div className="h-4 bg-gradient-to-r from-purple-200 to-purple-300 rounded-full w-3/5" />
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 p-4 bg-white rounded-2xl shadow-lg"
              >
                <Globe className="h-8 w-8 text-green-500" />
              </motion.div>

              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl"
              >
                <Award className="h-6 w-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-white rounded-3xl shadow-lg medical-shadow group"
            >
              <div className="inline-flex p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutSection;