import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Home, UtensilsCrossed, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const location = useLocation();
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="text-3xl font-bold">
              <span className="gradient-text">Crave</span>
              <span className="text-white">Corner</span>
            </div>
          </Link>

          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                isActive('/')
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              data-testid="nav-home"
            >
              <Home size={20} />
              <span className="font-medium">Home</span>
            </Link>

            <Link
              to="/menu"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                isActive('/menu')
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              data-testid="nav-menu"
            >
              <UtensilsCrossed size={20} />
              <span className="font-medium">Menu</span>
            </Link>

            <Link
              to="/cart"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all relative ${
                isActive('/cart')
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              data-testid="nav-cart"
            >
              <ShoppingCart size={20} />
              <span className="font-medium">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse" data-testid="cart-count-badge">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/admin"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                isActive('/admin')
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              data-testid="nav-admin"
            >
              <User size={20} />
              <span className="font-medium">Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;