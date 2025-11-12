import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const total = getCartTotal();

  const handleRemove = (itemId, itemName) => {
    removeFromCart(itemId);
    toast.success(`${itemName} removed from cart`);
  };

  const handleQuantityChange = (itemId, currentQuantity, delta) => {
    const newQuantity = currentQuantity + delta;
    if (newQuantity > 0) {
      updateQuantity(itemId, newQuantity);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
          <div className="text-center py-20 glass-effect rounded-2xl" data-testid="empty-cart-message">
            <ShoppingBag size={64} className="mx-auto mb-6 text-gray-400" />
            <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
            <p className="text-gray-400 mb-8">Add some delicious items from our menu!</p>
            <Link to="/menu" data-testid="empty-cart-browse-menu-btn">
              <button className="btn-primary">
                Browse Menu
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black pb-20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <div className="mb-8">
          <Link to="/menu" className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors" data-testid="back-to-menu-link">
            <ArrowLeft size={20} />
            <span>Back to Menu</span>
          </Link>
        </div>

        <h1 className="text-5xl font-bold mb-12 text-center">
          Your <span className="gradient-text">Cart</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div
                key={item.id}
                className="glass-effect rounded-2xl p-6 flex items-center space-x-6 animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`cart-item-${item.id}`}
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-xl"
                />
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1" data-testid={`cart-item-name-${item.id}`}>{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-2">{item.category}</p>
                  <p className="text-purple-400 font-bold" data-testid={`cart-item-price-${item.id}`}>${item.price.toFixed(2)}</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 glass-effect rounded-full px-4 py-2">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                      data-testid={`decrease-qty-btn-${item.id}`}
                    >
                      <Minus size={18} />
                    </button>
                    <span className="font-bold w-8 text-center" data-testid={`cart-item-quantity-${item.id}`}>{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                      data-testid={`increase-qty-btn-${item.id}`}
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  
                  <button
                    onClick={() => handleRemove(item.id, item.name)}
                    className="text-red-400 hover:text-red-300 transition-colors p-2"
                    data-testid={`remove-item-btn-${item.id}`}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-2xl p-8 sticky top-32">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span data-testid="cart-subtotal">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Fee</span>
                  <span data-testid="cart-delivery-fee">$5.00</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="gradient-text" data-testid="cart-total">${(total + 5).toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary text-lg py-4"
                data-testid="proceed-to-checkout-btn"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;