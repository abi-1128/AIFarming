import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Droplets, ShieldCheck, TrendingUp, Cpu, MessageSquare, ChevronRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="bg-earth-50 min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-earth-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Leaf className="text-primary-600 w-8 h-8" />
              <span className="text-2xl font-display font-bold text-earth-900 tracking-tight">AI Farming <span className="text-primary-600">Mentor</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-earth-700 font-medium">
              <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
              <a href="#experts" className="hover:text-primary-600 transition-colors">Mentorship</a>
              <a href="#about" className="hover:text-primary-600 transition-colors">Marketplace</a>
              <Link to="/login" className="btn-secondary py-2 px-6">Login</Link>
              <Link to="/register" className="btn-primary py-2 px-6">Join Now</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full font-medium text-sm mb-6 border border-primary-200">
              <Cpu className="w-4 h-4" />
              Empowering Agriculture with AI
            </div>
            <h1 className="text-6xl md:text-7xl font-display font-bold text-earth-950 leading-[1.1] mb-6">
              Cultivate Success <br />
              <span className="text-primary-600">Scientifically.</span>
            </h1>
            <p className="text-xl text-earth-700 mb-10 leading-relaxed max-w-lg">
              Join thousands of aspiring farmers using AI-driven insights to maximize yields, detect diseases early, and master modern farming techniques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="btn-primary text-lg flex items-center justify-center gap-2">
                Start Your Journey <ChevronRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="btn-secondary text-lg flex items-center justify-center gap-2">
                View AI Assistant <Cpu className="w-5 h-5" />
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-8 border-t border-earth-200 pt-8">
              <div>
                <p className="text-3xl font-bold text-earth-900">15k+</p>
                <p className="text-sm text-earth-500">Active Farmers</p>
              </div>
              <div className="w-px h-10 bg-earth-200" />
              <div>
                <p className="text-3xl font-bold text-earth-900">95%</p>
                <p className="text-sm text-earth-500">Yield Accuracy</p>
              </div>
              <div className="w-px h-10 bg-earth-200" />
              <div>
                <p className="text-3xl font-bold text-earth-900">4.9/5</p>
                <p className="text-sm text-earth-500">User Rating</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <img src="/assets/hero.png" alt="Modern Farming" className="w-full h-full object-cover" />
            </div>
            {/* Stats Card Overlay */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -left-6 glass-card p-6 max-w-[200px]"
            >
              <TrendingUp className="text-primary-600 mb-2" />
              <p className="text-sm text-earth-500 mb-1">Growth Forecast</p>
              <p className="text-xl font-bold text-earth-900">+24% Yield</p>
            </motion.div>
            
            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
              className="absolute -top-6 -right-6 glass-card p-6 max-w-[200px]"
            >
              <ShieldCheck className="text-primary-600 mb-2" />
              <p className="text-sm text-earth-500 mb-1">Crop Health</p>
              <p className="text-xl font-bold text-earth-900">100% Secure</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-earth-950 mb-4">Smart Tools for Modern Farmers</h2>
            <p className="text-earth-600 max-w-2xl mx-auto text-lg">Everything you need to transform your land into a high-yielding scientific farm.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Cpu className="w-8 h-8 text-primary-600" />}
              title="AI Crop Prediction"
              desc="Get personalized crop suggestions based on your soil, weather, and budget."
            />
            <FeatureCard 
              icon={<Droplets className="w-8 h-8 text-primary-600" />}
              title="Weather Insights"
              desc="Real-time hyperlocal weather forecasts with irrigation alerts."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-primary-600" />}
              title="Disease Detection"
              desc="Upload a photo and get instant AI-powered diagnosis for crop diseases."
            />
            <FeatureCard 
              icon={<MessageSquare className="w-8 h-8 text-primary-600" />}
              title="Expert Mentorship"
              desc="Connect with certified agricultural experts for one-on-one guidance."
            />
            <FeatureCard 
              icon={<TrendingUp className="w-8 h-8 text-primary-600" />}
              title="Market Trends"
              desc="Daily updates on crop prices and demand to help you sell profitably."
            />
            <FeatureCard 
              icon={<Leaf className="w-8 h-8 text-primary-600" />}
              title="Learning Center"
              desc="Access a vast library of videos, blogs, and scientific farming guides."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 rounded-3xl border border-earth-100 bg-earth-50 hover:bg-white hover:shadow-2xl transition-all duration-300"
  >
    <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-md mb-6">{icon}</div>
    <h3 className="text-2xl font-bold text-earth-900 mb-3">{title}</h3>
    <p className="text-earth-600 leading-relaxed">{desc}</p>
  </motion.div>
);

export default LandingPage;
