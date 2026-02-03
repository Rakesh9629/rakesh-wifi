import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wifi, Shield, Activity, Users, Smartphone, Radio, Lock, TrendingUp, CheckCircle, Zap } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Wifi,
      title: 'Network Management',
      description: 'Create and manage multiple WiFi networks with ease',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Advanced Security',
      description: 'WPA3 encryption and security policies to protect your network',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Activity,
      title: 'Real-time Monitoring',
      description: 'Monitor network performance and connected devices in real-time',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Users,
      title: 'User Management',
      description: 'Role-based access control for administrators and users',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Smartphone,
      title: 'Device Control',
      description: 'Register, approve, and manage all connected devices',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Radio,
      title: 'Access Points',
      description: 'Configure and monitor WiFi access points across locations',
      color: 'from-pink-500 to-pink-600'
    }
  ];

  const benefits = [
    'Centralized network management dashboard',
    'Automatic device registration and approval',
    'Network analytics and usage reports',
    'Multi-location access point management',
    'Guest network isolation',
    'Session timeout and bandwidth control'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 50, 0], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="container mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-3xl shadow-2xl mb-8"
            >
              <Wifi className="w-12 h-12 text-primary-600" />
            </motion.div>

            <div className="mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
                className="text-2xl md:text-3xl font-light text-blue-200 mb-4 tracking-widest"
              >
                {"WELCOME TO".split("").map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="inline-block"
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </motion.div>
              
              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-black mb-4"
              >
                {["WiFi", "Network", "Management"].map((word, wordIndex) => (
                  <motion.div
                    key={wordIndex}
                    initial={{ opacity: 0, x: -100, rotateX: 90 }}
                    animate={{ opacity: 1, x: 0, rotateX: 0 }}
                    transition={{ 
                      delay: 0.6 + wordIndex * 0.2,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="inline-block"
                  >
                    <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl">
                      {word.split("").map((letter, letterIndex) => (
                        <motion.span
                          key={letterIndex}
                          className="inline-block"
                          whileHover={{ 
                            scale: 1.2, 
                            color: "#fff",
                            textShadow: "0 0 20px rgba(255,255,255,0.8)"
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          {letter}
                        </motion.span>
                      ))}
                    </span>
                    {wordIndex < 2 && <span className="text-white/30 mx-3">•</span>}
                  </motion.div>
                ))}
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="inline-block"
              >
                <motion.span
                  animate={{ 
                    backgroundPosition: ["0%", "100%", "0%"],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-yellow-300 via-pink-300 to-yellow-300 bg-clip-text text-transparent"
                  style={{ backgroundSize: "200% auto" }}
                >
                  System
                </motion.span>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-primary-100 mb-12 max-w-3xl mx-auto"
            >
              Powerful, secure, and intuitive WiFi network management for modern organizations
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(255,255,255,0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
                className="group relative px-10 py-5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold text-lg shadow-2xl overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Get Started - Register
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
                className="group relative px-10 py-5 bg-white/10 backdrop-blur-md text-white rounded-2xl font-bold text-lg border-2 border-white/50 hover:bg-white/20 transition-all overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <span className="relative z-10">Login to Dashboard</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Powerful Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-primary-100">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 mb-20"
          >
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Why Choose Our System?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg text-white">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {[
              { icon: Wifi, label: 'Networks', value: '1000+' },
              { icon: Users, label: 'Users', value: '5000+' },
              { icon: Smartphone, label: 'Devices', value: '10K+' },
              { icon: Zap, label: 'Uptime', value: '99.9%' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-primary-100">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="border-t border-white/20 py-8"
        >
          <div className="container mx-auto px-6 text-center text-primary-100">
            <p>&copy; 2024 WiFi Network Management System. All rights reserved.</p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default LandingPage;
