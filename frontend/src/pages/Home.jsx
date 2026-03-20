import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const banners = [
  { image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&auto=format&fit=crop&q=60', title: '🛒 Big Billion Days Sale!', subtitle: 'Up to 80% off on Electronics, Fashion & More!', btn: 'Shop Now →' },
  { image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1400&auto=format&fit=crop&q=60', title: '📱 Mobile Fest!', subtitle: 'Latest smartphones at unbeatable prices!', btn: 'Explore →' },
  { image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&auto=format&fit=crop&q=60', title: '👟 Fashion Week!', subtitle: 'Top brands up to 70% off!', btn: 'Shop Fashion →' },
  { image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1400&auto=format&fit=crop&q=60', title: '💻 Electronics Bonanza!', subtitle: 'Best deals on Laptops & TVs!', btn: 'Grab Deals →' },
];

const categories = [
  { name: 'All', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200&auto=format&fit=crop&q=60' },
  { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&auto=format&fit=crop&q=60' },
  { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&auto=format&fit=crop&q=60' },
  { name: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&auto=format&fit=crop&q=60' },
  { name: 'Home', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=200&auto=format&fit=crop&q=60' },
  { name: 'Appliances', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&auto=format&fit=crop&q=60' },
  { name: 'Toys', image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=200&auto=format&fit=crop&q=60' },
  { name: 'Sports', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200&auto=format&fit=crop&q=60' },
  { name: 'Travel', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200&auto=format&fit=crop&q=60' },
];

const allProducts = [
  { _id: '1', name: 'iPhone 15 Pro', price: 134900, image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&auto=format&fit=crop&q=60', category: 'Mobiles', rating: 4.5 },
  { _id: '2', name: 'Samsung Galaxy S24', price: 79999, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&auto=format&fit=crop&q=60', category: 'Mobiles', rating: 4.3 },
  { _id: '3', name: 'Nike Air Max', price: 8999, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=60', category: 'Fashion', rating: 4.2 },
  { _id: '4', name: 'Sony WH-1000XM5', price: 29999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60', category: 'Electronics', rating: 4.7 },
  { _id: '5', name: "Levi's 511 Jeans", price: 2999, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&auto=format&fit=crop&q=60', category: 'Fashion', rating: 4.1 },
  { _id: '6', name: 'MacBook Air M2', price: 114900, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=60', category: 'Electronics', rating: 4.8 },
  { _id: '7', name: 'OnePlus 12', price: 64999, image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&auto=format&fit=crop&q=60', category: 'Mobiles', rating: 4.4 },
  { _id: '8', name: 'Adidas Ultraboost', price: 12999, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&auto=format&fit=crop&q=60', category: 'Fashion', rating: 4.3 },
  { _id: '9', name: 'iPad Air', price: 59900, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60', category: 'Electronics', rating: 4.6 },
  { _id: '10', name: 'Gaming Chair', price: 15999, image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&auto=format&fit=crop&q=60', category: 'Home', rating: 4.2 },
  { _id: '11', name: 'Cricket Bat', price: 1999, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&auto=format&fit=crop&q=60', category: 'Sports', rating: 4.0 },
  { _id: '12', name: 'Travel Backpack', price: 3499, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=60', category: 'Travel', rating: 4.4 },
];

const AutoBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ position: 'relative', overflow: 'hidden', height: 'clamp(200px, 40vw, 420px)' }}>
      {banners.map((banner, i) => (
        <div key={i} style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url(${banner.image})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '20px', color: '#fff',
          opacity: i === current ? 1 : 0,
          transition: 'opacity 0.8s ease',
          pointerEvents: i === current ? 'auto' : 'none'
        }}>
          <h1 style={{ fontSize: 'clamp(18px, 4vw, 36px)', fontWeight: '700', marginBottom: '8px' }}>
            {banner.title}
          </h1>
          <p style={{ fontSize: 'clamp(12px, 2vw, 16px)', opacity: 0.9, marginBottom: '20px' }}>
            {banner.subtitle}
          </p>
          <button
            onClick={() => {}}
            style={{
              padding: 'clamp(8px,2vw,12px) clamp(16px,4vw,32px)',
              background: '#ffe500', color: '#212121',
              border: 'none', borderRadius: '4px',
              fontWeight: '700', fontSize: 'clamp(13px,2vw,15px)',
              cursor: 'pointer'
            }}>
            {banner.btn}
          </button>
        </div>
      ))}

      {/* Dots */}
      <div style={{
        position: 'absolute', bottom: '16px', left: '50%',
        transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 10
      }}>
        {banners.map((_, i) => (
          <div key={i} onClick={() => setCurrent(i)} style={{
            width: i === current ? '24px' : '8px', height: '8px',
            borderRadius: '4px',
            background: i === current ? '#ffe500' : 'rgba(255,255,255,0.6)',
            cursor: 'pointer', transition: 'all 0.3s'
          }} />
        ))}
      </div>

      {/* Arrows */}
      {[{side: 'left', char: '‹', action: () => setCurrent(p => (p - 1 + banners.length) % banners.length)},
        {side: 'right', char: '›', action: () => setCurrent(p => (p + 1) % banners.length)}
      ].map(({side, char, action}) => (
        <button key={side} onClick={action} style={{
          position: 'absolute', [side]: '12px', top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.3)', border: 'none',
          borderRadius: '50%', width: '36px', height: '36px',
          cursor: 'pointer', fontSize: '20px', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 10
        }}>{char}</button>
      ))}
    </div>
  );
};

const Home = () => {
  const { addToCart } = useCart();
  const [selected, setSelected] = useState('All');
  const [added, setAdded] = useState({});

  const filtered = selected === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === selected);

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(prev => ({ ...prev, [product._id]: true }));
    setTimeout(() => setAdded(prev => ({ ...prev, [product._id]: false })), 1500);
  };

  return (
    <div style={{ background: '#f1f3f6', minHeight: '100vh' }}>

      <AutoBanner />

      {/* Categories */}
      <div style={{ background: '#fff', padding: '16px 24px', boxShadow: '0 2px 4px rgba(0,0,0,0.06)' }}>
        <div style={{
          display: 'flex', gap: '16px', overflowX: 'auto',
          paddingBottom: '4px', scrollbarWidth: 'none'
        }}>
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelected(cat.name)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', minWidth: '64px' }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '50%',
                overflow: 'hidden', marginBottom: '6px',
                border: selected === cat.name ? '2.5px solid #2874f0' : '2px solid #f1f3f6',
                transition: 'border 0.2s'
              }}>
                <img src={cat.image} alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.target.src = `https://picsum.photos/seed/${cat.name}/64`; }} />
              </div>
              <span style={{
                fontSize: '11px', whiteSpace: 'nowrap',
                fontWeight: selected === cat.name ? '700' : '500',
                color: selected === cat.name ? '#2874f0' : '#212121'
              }}>{cat.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div style={{ padding: '20px clamp(12px, 3vw, 24px)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: 'clamp(15px, 2.5vw, 20px)', fontWeight: '600', color: '#212121' }}>
            {selected === 'All' ? '🔥 Popular Products' : `📦 ${selected}`}
          </h2>
          {selected !== 'All' && (
            <span onClick={() => setSelected('All')}
              style={{ fontSize: '13px', color: '#2874f0', cursor: 'pointer', fontWeight: '500' }}>
              Clear ✕
            </span>
          )}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(140px, 20vw, 200px), 1fr))',
          gap: 'clamp(10px, 2vw, 16px)'
        }}>
          {filtered.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
              style={{
                background: '#fff', borderRadius: '8px',
                padding: 'clamp(10px, 2vw, 16px)',
                cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}>
              <img src={product.image} alt={product.name} loading="lazy"
                style={{ width: '100%', height: 'clamp(120px, 15vw, 180px)', objectFit: 'cover', borderRadius: '4px', marginBottom: '10px' }}
                onError={(e) => { e.target.src = `https://picsum.photos/seed/${product._id}/300/200`; }} />
              <h3 style={{ fontSize: 'clamp(12px, 1.5vw, 14px)', fontWeight: '600', marginBottom: '4px', color: '#212121' }}>
                {product.name}
              </h3>
              <p style={{ fontSize: '12px', color: '#f0a500', marginBottom: '4px' }}>
                {'★'.repeat(Math.floor(product.rating))}
                <span style={{ color: '#878787' }}> {product.rating}</span>
              </p>
              <p style={{ fontSize: 'clamp(14px, 2vw, 16px)', fontWeight: '700', color: '#212121', marginBottom: '10px' }}>
                ₹{product.price.toLocaleString()}
              </p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAdd(product)}
                style={{
                  width: '100%', padding: '8px',
                  background: added[product._id] ? '#26a541' : '#ff9f00',
                  color: '#fff', border: 'none', borderRadius: '4px',
                  fontWeight: '600', cursor: 'pointer',
                  fontSize: 'clamp(11px, 1.5vw, 13px)',
                  transition: 'background 0.3s'
                }}>
                {added[product._id] ? '✓ Added!' : 'Add to Cart'}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#172337', color: '#fff', padding: 'clamp(24px,4vw,40px) clamp(16px,4vw,24px)', marginTop: '40px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '24px', maxWidth: '1200px', margin: '0 auto'
        }}>
          {[
            { title: 'About', links: ['About Us', 'Careers', 'Press', 'Blog'] },
            { title: 'Help', links: ['Payments', 'Shipping', 'Returns', 'FAQ'] },
            { title: 'Policy', links: ['Privacy', 'Terms', 'Security', 'Sitemap'] },
            { title: 'Social', links: ['Facebook', 'Twitter', 'YouTube', 'Instagram'] },
          ].map(section => (
            <div key={section.title}>
              <h4 style={{ fontSize: '11px', color: '#878787', marginBottom: '12px', letterSpacing: '1px' }}>
                {section.title.toUpperCase()}
              </h4>
              {section.links.map(link => (
                <p key={link} style={{ fontSize: '13px', marginBottom: '8px', cursor: 'pointer', opacity: 0.8 }}>{link}</p>
              ))}
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '24px', borderTop: '1px solid #2d3d52', paddingTop: '20px' }}>
          <p style={{ fontSize: '13px', opacity: 0.6 }}>© 2024 Flipkart Clone. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;