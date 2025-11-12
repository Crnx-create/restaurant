import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Clock, CheckCircle, Bell } from 'lucide-react';
import Navbar from '../components/Navbar';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    fetchOrders();
    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/admin/orders`);
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
      setLoading(false);
    }
  };

  const connectWebSocket = () => {
    const wsUrl = BACKEND_URL.replace('https://', 'wss://').replace('http://', 'ws://');
    const socket = new WebSocket(`${wsUrl}/ws/notifications`);

    socket.onopen = () => {
      console.log('Admin WebSocket connected');
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'new_order') {
        toast.success('New order received!', {
          description: `Order from ${data.customer_name} - $${data.total.toFixed(2)}`,
          icon: <Bell className="text-green-400" />
        });
        fetchOrders(); // Refresh orders list
      } else if (data.type === 'status_update') {
        setOrders(prevOrders =>
          prevOrders.map(order =>
            order.id === data.order_id ? { ...order, status: data.status } : order
          )
        );
      }
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    socket.onclose = () => {
      console.log('Admin WebSocket disconnected');
    };

    setWs(socket);
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await axios.patch(`${API}/admin/orders/${orderId}/status`, {
        status: newStatus
      });
      
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
      
      toast.success(`Order status updated to ${newStatus}`);
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Confirmed':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Completed':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <Clock size={18} />;
      case 'Confirmed':
        return <Package size={18} />;
      case 'Completed':
        return <CheckCircle size={18} />;
      default:
        return <Clock size={18} />;
    }
  };

  const getOrderStats = () => {
    const pending = orders.filter(o => o.status === 'Pending').length;
    const confirmed = orders.filter(o => o.status === 'Confirmed').length;
    const completed = orders.filter(o => o.status === 'Completed').length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

    return { pending, confirmed, completed, totalRevenue };
  };

  const stats = getOrderStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-400">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/10 to-black pb-20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <h1 className="text-5xl font-bold mb-4 text-center">
          Admin <span className="gradient-text">Dashboard</span>
        </h1>
        <p className="text-center text-gray-400 mb-12">Manage orders and track restaurant performance</p>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass-effect rounded-2xl p-6" data-testid="stat-pending">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Pending Orders</span>
              <Clock className="text-yellow-400" size={24} />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-pending-count">{stats.pending}</p>
          </div>

          <div className="glass-effect rounded-2xl p-6" data-testid="stat-confirmed">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Confirmed Orders</span>
              <Package className="text-blue-400" size={24} />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-confirmed-count">{stats.confirmed}</p>
          </div>

          <div className="glass-effect rounded-2xl p-6" data-testid="stat-completed">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Completed Orders</span>
              <CheckCircle className="text-green-400" size={24} />
            </div>
            <p className="text-3xl font-bold" data-testid="stat-completed-count">{stats.completed}</p>
          </div>

          <div className="glass-effect rounded-2xl p-6" data-testid="stat-revenue">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Total Revenue</span>
              <span className="text-2xl">💰</span>
            </div>
            <p className="text-3xl font-bold gradient-text" data-testid="stat-revenue-amount">${stats.totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="glass-effect rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-bold">Recent Orders</h2>
          </div>

          {orders.length === 0 ? (
            <div className="p-12 text-center" data-testid="no-orders-message">
              <Package size={48} className="mx-auto mb-4 text-gray-400" />
              <p className="text-xl text-gray-400">No orders yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Order ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Customer</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Items</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Total</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors" data-testid={`admin-order-row-${order.id}`}>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-purple-400" data-testid={`admin-order-id-${order.id}`}>
                          {order.id.substring(0, 8)}...
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold" data-testid={`admin-order-customer-${order.id}`}>{order.customer_name}</p>
                          <p className="text-sm text-gray-400" data-testid={`admin-order-email-${order.id}`}>{order.customer_email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4" data-testid={`admin-order-items-count-${order.id}`}>
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold" data-testid={`admin-order-total-${order.id}`}>${order.total.toFixed(2)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border ${getStatusColor(order.status)}`} data-testid={`admin-order-status-${order.id}`}>
                          {getStatusIcon(order.status)}
                          <span className="text-sm font-semibold">{order.status}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Select
                          value={order.status}
                          onValueChange={(value) => handleStatusUpdate(order.id, value)}
                        >
                          <SelectTrigger className="w-[160px] bg-white/5 border-white/10" data-testid={`admin-status-select-${order.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Confirmed">Confirmed</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;