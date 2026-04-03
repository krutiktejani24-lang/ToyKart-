import { useState, useEffect } from 'react';
import { FiPackage, FiTruck, FiCheck, FiX, FiClock, FiEye } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const MyOrders = ({ setCurrentPage }) => {
  const { user, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      setCurrentPage('login');
      return;
    }
 
    loadOrders();
  }, [isAuthenticated]);

  const loadOrders = () => {
    try {
      const savedOrders = localStorage.getItem('userOrders');
      if (savedOrders) {
        const allOrders = JSON.parse(savedOrders);
        const userOrders = allOrders.filter(order => order.userId === user?.email);
        setOrders(userOrders);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading orders:', error);
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <FiClock className="status-icon pending" />;
      case 'Processing':
        return <FiPackage className="status-icon processing" />;
      case 'Shipped':
        return <FiTruck className="status-icon shipped" />;
      case 'Delivered':
        return <FiCheck className="status-icon delivered" />;
      case 'Cancelled':
        return <FiX className="status-icon cancelled" />;
      default:
        return <FiClock className="status-icon" />;
    }
  };

  const getStatusClass = (status) => {
    return status.toLowerCase();
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
  };

  if (loading) {
    return (
      <section className="myorders-page">
        <div className="container">
          <div className="loading-state">
            <div className="spinner">⏳</div>
            <p>Loading your orders...</p>
          </div>
        </div>
      </section>
    );
  }

  if (orders.length === 0) {
    return (
      <section className="myorders-page">
        <div className="container">
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Start shopping to see your orders here!</p>
            <button 
              className="btn btn-primary btn-large"
              onClick={() => setCurrentPage('products')}
            >
              Start Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="myorders-page">
      <div className="container">
        <div className="orders-header">
          <h1 className="orders-title">My Orders</h1>
          <p className="orders-subtitle">Track and manage your orders</p>
        </div>

        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3 className="order-id">Order #{order.id}</h3>
                  <p className="order-date">{new Date(order.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</p>
                </div>
                <div className={`order-status ${getStatusClass(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span>{order.status}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items.slice(0, 3).map((item, index) => (
                  <div key={index} className="order-item-preview">
                    <span className="item-emoji">{item.image}</span>
                    <div className="item-info">
                      <p className="item-name">{item.name}</p>
                      <p className="item-qty">Qty: {item.quantity}</p>
                    </div>
                    <p className="item-price">₹{item.price.toFixed(2)}</p>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <p className="more-items">+{order.items.length - 3} more items</p>
                )}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <span>Total:</span>
                  <span className="total-amount">₹{order.totalPrice.toFixed(2)}</span>
                </div>
                <button 
                  className="btn btn-outline"
                  onClick={() => viewOrderDetails(order)}
                >
                  <FiEye />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="order-modal-overlay" onClick={closeOrderDetails}>
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeOrderDetails}>×</button>
            
            <div className="modal-header">
              <h2>Order Details</h2>
              <div className={`order-status ${getStatusClass(selectedOrder.status)}`}>
                {getStatusIcon(selectedOrder.status)}
                <span>{selectedOrder.status}</span>
              </div>
            </div>

            <div className="modal-content">
              <div className="modal-section">
                <h3>Order Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Order ID:</span>
                    <span className="info-value">#{selectedOrder.id}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Order Date:</span>
                    <span className="info-value">{new Date(selectedOrder.date).toLocaleDateString()}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Payment Method:</span>
                    <span className="info-value">{selectedOrder.paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h3>Shipping Address</h3>
                <div className="address-card">
                  <p><strong>{selectedOrder.shippingAddress.fullName}</strong></p>
                  <p>{selectedOrder.shippingAddress.address}</p>
                  <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}</p>
                  <p>{selectedOrder.shippingAddress.country}</p>
                </div>
              </div>

              <div className="modal-section">
                <h3>Order Items</h3>
                <div className="modal-items">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="modal-item">
                      <span className="item-emoji-large">{item.image}</span>
                      <div className="item-details-full">
                        <p className="item-name-full">{item.name}</p>
                        <p className="item-price-full">₹{item.price} × {item.quantity}</p>
                      </div>
                      <p className="item-total">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3>Order Summary</h3>
                <div className="summary-breakdown">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{selectedOrder.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>₹{selectedOrder.shippingPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax:</span>
                    <span>₹{selectedOrder.taxPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row summary-total">
                    <span>Total:</span>
                    <span>₹{selectedOrder.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyOrders;