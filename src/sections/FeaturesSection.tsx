import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  Shield, 
  Smartphone, 
  Cloud, 
  Bell, 
  Users, 
  Lock, 
  Activity, 
  FileText,
  Zap,
  Globe
} from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const features = [
    {
      icon: Shield,
      title: 'Military-Grade Security',
      description: 'End-to-end encryption with blockchain technology ensures your data is completely secure and tamper-proof.',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Access your medical records anywhere, anytime with our responsive mobile application.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      icon: Cloud,
      title: 'Cloud Synchronization',
      description: 'Seamless sync across all your devices with real-time updates and backup functionality.',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Intelligent alerts for medication reminders, appointments, and health check-ups.',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      icon: Users,
      title: 'Provider Network',
      description: 'Connect with healthcare providers and share information securely with authorized personnel.',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-600'
    },
    {
      icon: Activity,
      title: 'Health Analytics',
      description: 'Advanced analytics and insights to help you understand your health patterns and trends.',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600'
    }
  ];

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-gradient-to-b from-green-50 to-white overflow-hidden">
      <motion.div
        style={{ y }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-green-100 px-4 py-2 rounded-full mb-4">
            <Zap className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Platform Features</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Cutting-Edge Healthcare
            <span className="gradient-text block">Technology</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of healthcare data management with our comprehensive suite of 
            innovative features designed for modern medical needs.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(16, 185, 129, 0.15)'
              }}
              className="relative group"
            >
              <div className="h-full p-8 bg-white rounded-3xl shadow-lg border border-gray-100 transition-all duration-300">
                {/* Icon */}
                <div className={`inline-flex p-4 ${feature.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-8 w-8 ${feature.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative bg-gradient-to-r from-green-500 to-blue-600 rounded-3xl p-12 text-white overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-20 left-20 w-32 h-32 border border-white rounded-full" />
              <div className="absolute bottom-20 right-20 w-24 h-24 border border-white rounded-full" />
              <div className="absolute top-1/2 left-1/2 w-40 h-40 border border-white rounded-full transform -translate-x-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">
                Ready to Transform Your Healthcare Experience?
              </h3>
              <p className="text-lg opacity-90 mb-8 leading-relaxed">
                Join thousands of patients and healthcare providers who trust SehatSecure 
                for secure, efficient, and accessible medical data management.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-green-600 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Start Free Trial
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-white text-white rounded-2xl font-semibold hover:bg-white hover:text-green-600 transition-all"
                >
                  Request Demo
                </motion.button>
              </div>
            </div>

            <div className="relative">
              {/* 3D Medical Icons Floating */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="relative w-80 h-80 mx-auto"
              >
                <div className="absolute inset-0 rounded-full border border-white/20" />
                
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2"
                >
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <Lock className="h-8 w-8 text-white" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2"
                >
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <Globe className="h-8 w-8 text-white" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                    <Activity className="h-8 w-8 text-white" />
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FeaturesSection;