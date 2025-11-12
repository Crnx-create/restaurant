import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, Package, Clock, Home } from 'lucide-react';
import Navbar from '../components/Navbar';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    fetchOrder();
    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API}/orders/${orderId}`);
      setOrder(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching order:', error);
      toast.error('Failed to load order details');
      setLoading(false);
    }
  };

  const connectWebSocket = () => {
    const wsUrl = BACKEND_URL.replace('https://', 'wss://').replace('http://', 'ws://');
    const socket = new WebSocket(`${wsUrl}/ws/notifications`);

    socket.onopen = () => {
      console.log('WebSocket connected');
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'status_update' && data.order_id === orderId) {
        setOrder(prev => ({ ...prev, status: data.status }));
        toast.success(`Order status updated to: ${data.status}`);
      }
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    socket.onclose = () => {
      console.log('WebSocket disconnected');
    };

    setWs(socket);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'text-yellow-400';
      case 'Confirmed':
        return 'text-blue-400';
      case 'Completed':
        return 'text-green-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <Clock size={24} />;
      case 'Confirmed':
        return <Package size={24} />;
      case 'Completed':
        return <CheckCircle size={24} />;
      default:
        return <Clock size={24} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-400">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
          <div className="text-center py-20 glass-effect rounded-2xl" data-testid="order-not-found">
            <h2 className="text-3xl font-bold mb-4">Order Not Found</h2>
            <Link to="/" data-testid="order-not-found-home-btn">
              <button className="btn-primary mt-6">Back to Home</button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black pb-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        {/* Success Header */}
        <div className="text-center mb-12 animate-slide-in">
          <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 rounded-full p-4 mb-6">
            <CheckCircle size={64} className="text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Order <span className="gradient-text">Confirmed!</span>
          </h1>
          <p className="text-xl text-gray-400">
            Thank you for your order. We're preparing your delicious meal!
          </p>
        </div>

        {/* Order Details */}
        <div className="space-y-6">
          {/* Order Status */}
          <div className="glass-effect rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Order Status</h2>
              <div className={`flex items-center space-x-2 ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                <span className="font-bold text-lg" data-testid="order-status">{order.status}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className={`text-center p-4 rounded-xl ${order.status === 'Pending' ? 'bg-yellow-500/20' : 'bg-white/5'}`}>
                <Clock size={32} className={`mx-auto mb-2 ${order.status === 'Pending' ? 'text-yellow-400' : 'text-gray-500'}`} />
                <p className="text-sm font-semibold">Pending</p>
              </div>
              <div className={`text-center p-4 rounded-xl ${order.status === 'Confirmed' ? 'bg-blue-500/20' : 'bg-white/5'}`}>
                <Package size={32} className={`mx-auto mb-2 ${order.status === 'Confirmed' ? 'text-blue-400' : 'text-gray-500'}`} />
                <p className="text-sm font-semibold">Confirmed</p>
              </div>
              <div className={`text-center p-4 rounded-xl ${order.status === 'Completed' ? 'bg-green-500/20' : 'bg-white/5'}`}>
                <CheckCircle size={32} className={`mx-auto mb-2 ${order.status === 'Completed' ? 'text-green-400' : 'text-gray-500'}`} />
                <p className="text-sm font-semibold">Completed</p>
              </div>
            </div>
          </div>

          {/* Order Information */}
          <div className="glass-effect rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Order Information</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-400 mb-1">Order ID</p>
                <p className="font-semibold" data-testid="order-id">{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Customer Name</p>
                <p className="font-semibold" data-testid="order-customer-name">{order.customer_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Email</p>
                <p className="font-semibold" data-testid="order-customer-email">{order.customer_email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Phone</p>
                <p className="font-semibold" data-testid="order-customer-phone">{order.customer_phone}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-400 mb-1">Delivery Address</p>
                <p className="font-semibold" data-testid="order-customer-address">{order.customer_address}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="glass-effect rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Order Items</h2>
            
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0" data-testid={`order-item-${index}`}>
                  <div>
                    <p className="font-semibold" data-testid={`order-item-name-${index}`}>{item.name}</p>
                    <p className="text-sm text-gray-400">Quantity: <span data-testid={`order-item-quantity-${index}`}>{item.quantity}</span></p>
                  </div>
                  <p className="font-bold" data-testid={`order-item-price-${index}`}>${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              
              <div className="flex justify-between text-xl font-bold pt-4">
                <span>Total</span>
                <span className="gradient-text" data-testid="order-total">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" data-testid="order-confirmation-home-btn">
              <button className="btn-primary flex items-center space-x-2">
                <Home size={20} />
                <span>Back to Home</span>
              </button>
            </Link>
            <Link to="/menu" data-testid="order-confirmation-menu-btn">
              <button className="btn-secondary">Order Again</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;