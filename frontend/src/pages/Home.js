import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Clock, Award } from 'lucide-react';
import Navbar from '../components/Navbar';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/10 to-transparent"></div>
        
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="Food background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-in">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Sparkles className="text-pink-400" size={24} />
              <span className="text-pink-400 font-semibold text-lg">Welcome to CraveCorner</span>
              <Sparkles className="text-pink-400" size={24} />
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Where Every Bite
              <br />
              <span className="gradient-text">Tells a Story</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Experience culinary excellence with our carefully crafted dishes,
              delivered fresh to your doorstep
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/menu" data-testid="hero-explore-menu-btn">
                <button className="btn-primary flex items-center space-x-2 text-lg">
                  <span>Explore Menu</span>
                  <ArrowRight size={20} />
                </button>
              </Link>
              
              <Link to="/admin" data-testid="hero-admin-btn">
                <button className="btn-secondary text-lg">
                  Admin Dashboard
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute bottom-20 left-10 animate-float hidden lg:block">
          <div className="glass-effect rounded-2xl p-4 w-64">
            <img
              src="https://images.unsplash.com/photo-1527751171053-6ac5ec50000b"
              alt="Featured dish"
              className="w-full h-32 object-cover rounded-xl mb-2"
            />
            <p className="text-sm font-semibold">Signature Appetizers</p>
          </div>
        </div>

        <div className="absolute bottom-32 right-10 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
          <div className="glass-effect rounded-2xl p-4 w-64">
            <img
              src="https://images.unsplash.com/photo-1551024506-0bccd828d307"
              alt="Dessert"
              className="w-full h-32 object-cover rounded-xl mb-2"
            />
            <p className="text-sm font-semibold">Artisan Desserts</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Choose <span className="gradient-text">CraveCorner?</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-effect rounded-2xl p-8 text-center card-hover" data-testid="feature-quality">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium Quality</h3>
              <p className="text-gray-400">
                Fresh ingredients sourced daily from local farms and trusted suppliers
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-8 text-center card-hover" data-testid="feature-delivery">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Fast Delivery</h3>
              <p className="text-gray-400">
                Hot, fresh meals delivered to your door in 30 minutes or less
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-8 text-center card-hover" data-testid="feature-experience">
              <div className="bg-gradient-to-br from-rose-500 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Amazing Experience</h3>
              <p className="text-gray-400">
                Exceptional service and unforgettable flavors in every order
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto glass-effect rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Satisfy Your Cravings?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Browse our diverse menu and order your favorite dishes today
          </p>
          <Link to="/menu" data-testid="cta-order-now-btn">
            <button className="btn-primary text-lg flex items-center space-x-2 mx-auto">
              <span>Order Now</span>
              <ArrowRight size={20} />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; 2025 CraveCorner. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;