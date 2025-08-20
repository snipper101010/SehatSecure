import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Heart, Target, Eye, Lightbulb, Users, Globe } from 'lucide-react';

const PurposeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, 0, -15]);

  return (
    <section id="purpose" ref={sectionRef} className="py-24 bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-full mb-4">
            <Target className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">Our Purpose & Values</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Driven by Purpose,
            <span className="gradient-text block">Powered by Innovation</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our mission goes beyond technology. We're committed to transforming healthcare 
            through trust, transparency, and patient empowerment.
          </p>
        </motion.div>

        {/* Main Purpose Card with Zoom Effect */}
        <motion.div
          style={{ scale, rotateX }}
          className="mb-20 perspective-1000"
        >
          <motion.div
            initial={{ opacity: 0, z: -100 }}
            animate={isInView ? { opacity: 1, z: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative bg-gradient-to-br from-green-500 via-blue-500 to-purple-600 rounded-3xl p-12 text-white overflow-hidden"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Background Animation */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl"
              />
              <motion.div
                animate={{ 
                  scale: [1, 0.9, 1],
                  rotate: [0, -3, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-3xl"
              />
            </div>

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="inline-flex p-6 bg-white/20 rounded-3xl backdrop-blur-sm mb-8"
              >
                <Heart className="h-16 w-16 text-white" />
              </motion.div>

              <h3 className="text-4xl font-bold mb-6">
                "Healthcare data should be seamless, secure, and patient-first"
              </h3>
              
              <p className="text-xl opacity-90 max-w-4xl mx-auto leading-relaxed mb-8">
                We believe every individual deserves complete control over their health information. 
                Our platform bridges the gap between patients and providers through cutting-edge 
                technology built on the foundation of trust, transparency, and innovation.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Eye className="h-5 w-5" />
                  <span className="font-medium">Transparent</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Users className="h-5 w-5" />
                  <span className="font-medium">Patient-Centric</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <Globe className="h-5 w-5" />
                  <span className="font-medium">Globally Accessible</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Core Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Heart,
              title: 'Compassionate Care',
              description: 'Every feature is designed with empathy, understanding the human side of healthcare.',
              color: 'from-red-500 to-pink-500',
              bgColor: 'bg-red-50'
            },
            {
              icon: Lightbulb,
              title: 'Continuous Innovation',
              description: 'We never stop pushing the boundaries of what\'s possible in healthcare technology.',
              color: 'from-yellow-500 to-orange-500',
              bgColor: 'bg-yellow-50'
            },
            {
              icon: Users,
              title: 'Community First',
              description: 'Building a global community where patients and providers thrive together.',
              color: 'from-blue-500 to-indigo-500',
              bgColor: 'bg-blue-50'
            }
          ].map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 + index * 0.2 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group perspective-1000"
            >
              <div className="h-full p-8 bg-white rounded-3xl shadow-lg medical-shadow border border-gray-100 transition-all duration-300"
                   style={{ transformStyle: 'preserve-3d' }}>
                <div className={`inline-flex p-4 ${value.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                  <value.icon className="h-8 w-8 text-gray-700" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>

                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center bg-gradient-to-r from-gray-50 to-white p-12 rounded-3xl shadow-lg"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Commitment</h3>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="space-y-3">
              <h4 className="font-bold text-green-600 text-lg">Security First</h4>
              <p className="text-gray-600">Your medical data is protected with the highest level of security and privacy standards.</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-blue-600 text-lg">Innovation Always</h4>
              <p className="text-gray-600">We continuously evolve our platform to meet the changing needs of modern healthcare.</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-purple-600 text-lg">Global Impact</h4>
              <p className="text-gray-600">Making quality healthcare data management accessible to everyone, everywhere.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PurposeSection;