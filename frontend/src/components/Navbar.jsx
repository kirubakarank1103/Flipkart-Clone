import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaUser, FaSearch } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [search, setSearch] = useState('');
  const { cartItems } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) window.location.href = `/?search=${search}`;
  };

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
      {/* Top Row */}
      <nav style={{
        background: '#2874f0',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        height: '56px',
        gap: '12px',
        boxSizing: 'border-box',
        width: '100%'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ color: '#fff', fontSize: '20px', fontWeight: '700', fontStyle: 'italic' }}>Flipkart</span>
            <span style={{ color: '#ffe500', fontSize: '10px' }}>✦ Plus</span>
          </div>
        </Link>

        {/* Desktop Search — hidden on mobile */}
        <form onSubmit={handleSearch} style={{
          flex: 1, display: 'flex', minWidth: 0,
          '@media (max-width: 600px)': { display: 'none' }
        }} className="desktop-search">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products, brands and more"
            style={{
              width: '100%', padding: '10px 16px',
              borderRadius: '2px 0 0 2px', border: 'none',
              fontSize: '14px', outline: 'none', minWidth: 0
            }}
          />
          <button type="submit" style={{
            padding: '0 14px', background: '#fff',
            border: 'none', cursor: 'pointer',
            borderRadius: '0 2px 2px 0',
            color: '#2874f0', flexShrink: 0
          }}>
            <FaSearch />
          </button>
        </form>

        {/* Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0, marginLeft: 'auto' }}>
          <Link to="/login" style={{
            color: '#fff', textDecoration: 'none', fontSize: '14px',
            fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px'
          }}>
            <FaUser size={13} />
            <span className="hide-mobile">Login</span>
          </Link>
          <Link to="/cart" style={{
            color: '#fff', textDecoration: 'none', fontSize: '14px',
            fontWeight: '600', display: 'flex', alignItems: 'center',
            gap: '5px', position: 'relative'
          }}>
            <FaShoppingCart size={16} />
            <span className="hide-mobile">Cart</span>
            {cartItems.length > 0 && (
              <span style={{
                position: 'absolute', top: '-8px', right: '-10px',
                background: '#ff6161', color: '#fff', borderRadius: '50%',
                width: '16px', height: '16px', fontSize: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: '700'
              }}>
                {cartItems.length}
              </span>
            )}
          </Link>
          <Link to="/admin" style={{
            color: '#fff', textDecoration: 'none', fontSize: '13px',
            fontWeight: '600', background: 'rgba(255,255,255,0.15)',
            padding: '6px 12px', borderRadius: '4px', flexShrink: 0
          }}>
            Admin
          </Link>
        </div>
      </nav>

      {/* Mobile Search Row */}
      <form onSubmit={handleSearch} className="mobile-search" style={{
        background: '#2874f0',
        padding: '0 12px 10px',
        display: 'none'
      }}>
        <div style={{ display: 'flex' }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{
              flex: 1, padding: '8px 12px',
              borderRadius: '2px 0 0 2px', border: 'none',
              fontSize: '14px', outline: 'none'
            }}
          />
          <button type="submit" style={{
            padding: '0 12px', background: '#fff',
            border: 'none', cursor: 'pointer',
            borderRadius: '0 2px 2px 0', color: '#2874f0'
          }}>
            <FaSearch />
          </button>
        </div>
      </form>

      <style>{`
        @media (max-width: 600px) {
          .desktop-search { display: none !important; }
          .mobile-search { display: block !important; }
          .hide-mobile { display: none; }
        }
        @media (min-width: 601px) {
          .mobile-search { display: none !important; }
          .desktop-search { display: flex !important; }
        }
      `}</style>
    </div>
  );
};

export default Navbar;