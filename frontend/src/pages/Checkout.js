import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { CreditCard, Loader2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

let stripePromise = null;

const CheckoutForm = ({ clientSecret, customerInfo, setCustomerInfo }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const [processing, setProcessing] = useState(false);
  const total = getCartTotal() + 5;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
      toast.error('Please fill in all customer information');
      return;
    }

    setProcessing(true);

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        toast.error(submitError.message);
        setProcessing(false);
        return;
      }

      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: window.location.origin,
        },
        redirect: 'if_required',
      });

      if (error) {
        toast.error(error.message);
        setProcessing(false);
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Create order in database
        const orderData = {
          customer_name: customerInfo.name,
          customer_email: customerInfo.email,
          customer_phone: customerInfo.phone,
          customer_address: customerInfo.address,
          items: cart.map(item => ({
            menu_item_id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
          })),
          total: total,
          payment_intent_id: paymentIntent.id
        };

        const response = await axios.post(`${API}/orders`, orderData);
        
        clearCart();
        toast.success('Payment successful! Order placed.');
        navigate(`/order-confirmation/${response.data.id}`);
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="checkout-form">
      <div className="glass-effect rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <CreditCard size={24} className="text-purple-400" />
          <span>Payment Details</span>
        </h2>
        <PaymentElement />
      </div>

      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        data-testid="submit-payment-btn"
      >
        {processing ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <span>Pay ${total.toFixed(2)}</span>
        )}
      </button>
    </form>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal } = useCart();
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(true);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const total = getCartTotal() + 5;

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
      return;
    }

    const initializeStripe = async () => {
      try {
        // Get Stripe publishable key
        const configResponse = await axios.get(`${API}/stripe-config`);
        stripePromise = loadStripe(configResponse.data.publishableKey);

        // Create payment intent
        const response = await axios.post(`${API}/create-payment-intent`, {
          amount: total
        });

        setClientSecret(response.data.clientSecret);
        setLoading(false);
      } catch (error) {
        console.error('Error initializing payment:', error);
        toast.error('Failed to initialize payment');
        setLoading(false);
      }
    };

    initializeStripe();
  }, [cart, total, navigate]);

  const handleInputChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <Loader2 size={48} className="animate-spin mx-auto mb-4 text-purple-400" />
          <p className="text-gray-400">Initializing payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black pb-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <h1 className="text-5xl font-bold mb-12 text-center">
          <span className="gradient-text">Checkout</span>
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Customer Information */}
          <div className="space-y-6">
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-6">Your Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                    placeholder="John Doe"
                    required
                    data-testid="customer-name-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                    placeholder="john@example.com"
                    required
                    data-testid="customer-email-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                    placeholder="+1 (555) 000-0000"
                    required
                    data-testid="customer-phone-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="address">Delivery Address</label>
                  <textarea
                    id="address"
                    name="address"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white resize-none"
                    placeholder="123 Main St, Apt 4B, City, State 12345"
                    required
                    data-testid="customer-address-input"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="glass-effect rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm" data-testid={`checkout-item-${item.id}`}>
                    <span className="text-gray-400">{item.name} x {item.quantity}</span>
                    <span data-testid={`checkout-item-total-${item.id}`}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span data-testid="checkout-subtotal">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Fee</span>
                  <span data-testid="checkout-delivery-fee">$5.00</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-2">
                  <span>Total</span>
                  <span className="gradient-text" data-testid="checkout-total">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div>
            {clientSecret && stripePromise && (
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm
                  clientSecret={clientSecret}
                  customerInfo={customerInfo}
                  setCustomerInfo={setCustomerInfo}
                />
              </Elements>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;