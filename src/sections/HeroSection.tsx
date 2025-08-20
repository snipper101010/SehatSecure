import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Shield, Smartphone, ArrowRight, Play } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -150]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <motion.div
        className="absolute inset-0"
        style={{ y }}
      >
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-green-400 rounded-full opacity-60 floating-animation" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-blue-400 rounded-full opacity-40 floating-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-green-300 rounded-full opacity-80 floating-animation" style={{ animationDelay: '4s' }} />
      </motion.div>

      {/* Interactive Cursor Effect */}
      <motion.div
        className="fixed pointer-events-none z-10"
        animate={{
          x: mousePosition.x - 10,
          y: mousePosition.y - 10,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        <div className="w-5 h-5 border-2 border-green-500 rounded-full opacity-30" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Trusted by 50,000+ patients</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Your Digital
              <span className="gradient-text block">Medical Passport</span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed">
              Revolutionizing healthcare data management by making it seamless, secure, and patient-first. 
              Carry your health records safely wherever you go.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/signup">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl font-semibold shadow-2xl hover:shadow-green-300 transition-all flex items-center space-x-2"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-2xl font-semibold hover:border-green-300 hover:bg-green-50 transition-all flex items-center space-x-2"
              >
                <Play className="h-5 w-5" />
                <span>Watch Demo</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Right Content - 3D Medical Card */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <div className="relative">
            {/* Main Card */}
            <motion.div
              whileHover={{ rotateY: 15, rotateX: 5 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="bg-gradient-to-br from-white to-green-50 p-8 rounded-3xl shadow-2xl medical-shadow border border-green-100"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Medical ID</h3>
                    <p className="text-sm text-gray-600">Digital Passport</p>
                  </div>
                </div>
                <div className="p-2 bg-green-100 rounded-xl">
                  <Shield className="h-5 w-5 text-green-600" />
                </div>
              </div>

              {/* Card Content */}
              <div className="space-y-4">
                <div className="h-3 bg-gradient-to-r from-green-200 to-green-300 rounded-full" />
                <div className="h-3 bg-gradient-to-r from-blue-200 to-blue-300 rounded-full w-4/5" />
                <div className="h-3 bg-gradient-to-r from-green-200 to-green-300 rounded-full w-3/5" />
              </div>

              {/* Emergency Access Badge */}
              <div className="mt-6 p-3 bg-red-50 rounded-xl border border-red-100">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full pulse-green" />
                  <span className="text-sm font-medium text-red-700">Emergency Access Ready</span>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-20 blur-xl"
            />

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 p-4 bg-white rounded-2xl shadow-lg"
            >
              <Smartphone className="h-8 w-8 text-green-500" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm text-gray-500">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-green-400 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-green-400 rounded-full mt-2" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;