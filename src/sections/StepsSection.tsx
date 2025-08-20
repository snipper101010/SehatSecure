import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  UserPlus, 
  Upload, 
  Shield, 
  Smartphone, 
  CheckCircle, 
  ArrowRight,
  QrCode,
  Bell,
  Share2
} from 'lucide-react';

const StepsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const steps = [
    {
      icon: UserPlus,
      step: '01',
      title: 'Create Your Account',
      description: 'Sign up in minutes with our streamlined onboarding process. Verify your identity securely.',
      details: ['Email verification', 'Identity confirmation', 'Privacy settings'],
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Upload,
      step: '02',
      title: 'Upload Medical Records',
      description: 'Safely upload your existing medical documents and health information to our secure platform.',
      details: ['Document scanning', 'Data encryption', 'Cloud storage'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Shield,
      step: '03',
      title: 'Set Privacy Controls',
      description: 'Customize who can access your information and under what circumstances.',
      details: ['Access permissions', 'Emergency contacts', 'Provider authorization'],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: QrCode,
      step: '04',
      title: 'Get Your Digital Passport',
      description: 'Receive your unique QR code and digital medical passport for instant access.',
      details: ['QR code generation', 'Digital wallet', 'Emergency card'],
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Smartphone,
      step: '05',
      title: 'Access Anywhere',
      description: 'Use your medical passport on any device, anytime, anywhere in the world.',
      details: ['Mobile app', 'Web portal', 'Offline access'],
      color: 'from-teal-500 to-cyan-500',
      bgColor: 'bg-teal-50'
    }
  ];

  return (
    <section id="steps" ref={sectionRef} className="py-24 bg-gradient-to-b from-white via-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-100 to-teal-100 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">How It Works</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Get Started in
            <span className="gradient-text block">5 Simple Steps</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join thousands of patients who have already transformed their healthcare experience 
            with SehatSecure's revolutionary digital medical passport system.
          </p>
        </motion.div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-green-200 via-blue-200 to-purple-200 rounded-full" />

          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative grid lg:grid-cols-2 gap-8 items-center mb-16 ${
                index % 2 === 0 ? '' : 'lg:text-right'
              }`}
            >
              {/* Content */}
              <div className={`${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="p-8 bg-white rounded-3xl shadow-lg medical-shadow border border-gray-100"
                >
                  <div className={`flex items-center ${index % 2 === 0 ? '' : 'lg:justify-end'} mb-4`}>
                    <div className={`inline-flex p-3 ${step.bgColor} rounded-2xl mr-4 ${index % 2 === 0 ? '' : 'lg:mr-0 lg:ml-4 lg:order-2'}`}>
                      <step.icon className="h-8 w-8 text-gray-700" />
                    </div>
                    <div className="text-4xl font-bold gradient-text">
                      {step.step}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  <div className={`space-y-2 ${index % 2 === 0 ? '' : 'lg:text-left'}`}>
                    {step.details.map((detail, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Visual Element */}
              <div className={`${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} flex justify-center`}>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                  whileHover={{ scale: 1.05, rotateY: 10 }}
                  className="relative group perspective-1000"
                >
                  <div 
                    className={`w-64 h-64 bg-gradient-to-br ${step.color} rounded-3xl p-8 flex items-center justify-center shadow-2xl`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <step.icon className="h-24 w-24 text-white group-hover:scale-110 transition-transform" />
                    
                    {/* Floating Elements */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="absolute -top-4 -right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                    >
                      <CheckCircle className="h-4 w-4 text-white" />
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Timeline Node */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full border-4 border-white shadow-lg z-10"
              />

              {/* Connecting Arrow */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                  className="hidden lg:block absolute left-1/2 top-full transform -translate-x-1/2 mt-4"
                >
                  <ArrowRight className="h-6 w-6 text-green-400 rotate-90" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-6">
              Ready to Get Your Digital Medical Passport?
            </h3>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Start your journey towards secure, accessible healthcare today. 
              Join the digital health revolution with SehatSecure.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-green-600 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>Start Your Free Account</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white rounded-2xl font-semibold hover:bg-white hover:text-green-600 transition-all flex items-center justify-center space-x-2"
              >
                <Share2 className="h-5 w-5" />
                <span>Share with Your Doctor</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StepsSection;