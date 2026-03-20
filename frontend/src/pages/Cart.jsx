import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, totalPrice } = useCart();
  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOrder = () => {
    if (cartItems.length === 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrdered(true);
    }, 2000);
  };

  if (ordered) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          minHeight: '80vh', display: 'flex',
          flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', textAlign: 'center', padding: '40px'
        }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎉</div>
        <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#26a541', marginBottom: '8px' }}>
          Order Placed Successfully!
        </h2>
        <p style={{ color: '#878787', fontSize: '15px', marginBottom: '32px' }}>
          Your order will be delivered in 3-5 business days.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setOrdered(false); window.location.href = '/'; }}
          style={{
            padding: '14px 32px', background: '#2874f0',
            color: '#fff', border: 'none', borderRadius: '4px',
            fontSize: '16px', fontWeight: '600', cursor: 'pointer'
          }}>
          Continue Shopping
        </motion.button>
      </motion.div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: '80px', marginBottom: '16px' }}>🛒</div>
        <h2 style={{ fontSize: '24px', color: '#212121', marginBottom: '8px' }}>
          Your cart is empty!
        </h2>
        <p style={{ color: '#878787', marginBottom: '24px' }}>Add items to get started</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { window.location.href = '/'; }}
          style={{
            padding: '12px 32px', background: '#2874f0',
            color: '#fff', border: 'none', borderRadius: '4px',
            fontSize: '15px', fontWeight: '600', cursor: 'pointer'
          }}>
          Shop Now
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div style={{ background: '#f1f3f6', minHeight: '100vh', padding: 'clamp(12px, 3vw, 20px)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(16px, 2.5vw, 20px)', fontWeight: '600', marginBottom: '16px', color: '#212121' }}>
          🛒 My Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
        </h2>

        <AnimatePresence>
          {cartItems.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              style={{
                background: '#fff', borderRadius: '8px',
                padding: 'clamp(12px, 2vw, 20px)',
                marginBottom: '12px',
                display: 'flex', alignItems: 'center',
                gap: 'clamp(10px, 2vw, 16px)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}>
              <img src={item.image} alt={item.name}
                style={{ width: 'clamp(60px, 10vw, 90px)', height: 'clamp(60px, 10vw, 90px)', objectFit: 'cover', borderRadius: '4px', flexShrink: 0 }}
                onError={(e) => { e.target.src = `https://picsum.photos/seed/${item._id}/90`; }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 'clamp(13px, 2vw, 16px)', fontWeight: '600', marginBottom: '4px', color: '#212121' }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: 'clamp(14px, 2vw, 18px)', fontWeight: '700', color: '#212121', marginBottom: '4px' }}>
                  ₹{item.price.toLocaleString()}
                </p>
                <p style={{ fontSize: '13px', color: '#878787' }}>Qty: {item.quantity}</p>
                <p style={{ fontSize: '13px', color: '#26a541', fontWeight: '500' }}>
                  Subtotal: ₹{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => removeFromCart(item._id)}
                style={{
                  padding: 'clamp(6px, 1vw, 8px) clamp(10px, 2vw, 16px)',
                  background: '#fff', color: '#ff6161',
                  border: '1px solid #ff6161', borderRadius: '4px',
                  cursor: 'pointer', fontWeight: '600',
                  fontSize: 'clamp(11px, 1.5vw, 13px)', flexShrink: 0
                }}>
                Remove
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Price Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: '#fff', borderRadius: '8px',
            padding: 'clamp(16px, 3vw, 24px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px', color: '#878787', letterSpacing: '1px' }}>
            PRICE DETAILS
          </h3>

          {[
            { label: `Price (${cartItems.length} items)`, value: `₹${totalPrice.toLocaleString()}` },
            { label: 'Discount', value: '-₹0', color: '#26a541' },
            { label: 'Delivery Charges', value: 'FREE', color: '#26a541' },
          ].map(row => (
            <div key={row.label} style={{
              display: 'flex', justifyContent: 'space-between',
              marginBottom: '12px', fontSize: '14px', color: '#212121'
            }}>
              <span>{row.label}</span>
              <span style={{ color: row.color || '#212121', fontWeight: '500' }}>{row.value}</span>
            </div>
          ))}

          <div style={{ borderTop: '1px dashed #ddd', paddingTop: '12px', marginTop: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>Total Amount</span>
              <span style={{ fontSize: '18px', fontWeight: '700' }}>₹{totalPrice.toLocaleString()}</span>
            </div>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

            <motion.button
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              onClick={handleOrder}
              disabled={loading}
              style={{
                width: '100%', padding: '14px',
                background: loading ? '#aaa' : '#fb641b',
                color: '#fff', border: 'none', borderRadius: '4px',
                fontSize: '16px', fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.3s',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '8px'
              }}>
              {loading ? (
                <>
                  <span style={{
                    width: '18px', height: '18px',
                    border: '2px solid #fff',
                    borderTop: '2px solid transparent',
                    borderRadius: '50%',
                    display: 'inline-block',
                    animation: 'spin 0.8s linear infinite'
                  }} />
                  Placing Order...
                </>
              ) : '🛍️ Place Order'}
            </motion.button>

            <p style={{ textAlign: 'center', fontSize: '12px', color: '#878787', marginTop: '12px' }}>
              🔒 Safe and Secure Payments
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;