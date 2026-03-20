import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: '', image: '' });
  const [editing, setEditing] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      setProducts(products.map(p => p.id === editing ? { ...form, id: editing } : p));
      setEditing(null);
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', price: '', category: '', image: '' });
  };

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleEdit = (product) => {
    setForm(product);
    setEditing(product.id);
  };

  return (
    <div style={{ background: '#f1f3f6', minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px', color: '#212121' }}>
          🛠️ Admin Panel
        </h2>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ background: '#fff', borderRadius: '8px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: '600' }}>
            {editing ? 'Edit Product' : 'Add New Product'}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {['name', 'price', 'category', 'image'].map((field) => (
              <input
                key={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                style={{
                  padding: '10px 12px', border: '1px solid #ddd',
                  borderRadius: '4px', fontSize: '14px', outline: 'none'
                }} />
            ))}
          </div>
          <button onClick={handleSubmit} style={{
            marginTop: '16px', padding: '10px 24px',
            background: '#2874f0', color: '#fff', border: 'none',
            borderRadius: '4px', fontWeight: '600', cursor: 'pointer'
          }}>
            {editing ? 'Update Product' : 'Add Product'}
          </button>
        </motion.div>

        {/* Products Table */}
        {products.length > 0 && (
          <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f1f3f6' }}>
                  {['Name', 'Price', 'Category', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px', fontWeight: '600', color: '#878787' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} style={{ borderTop: '1px solid #f1f3f6' }}>
                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>{product.name}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>₹{product.price}</td>
                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>{product.category}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <button onClick={() => handleEdit(product)}
                        style={{ marginRight: '8px', padding: '6px 12px', background: '#2874f0', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(product.id)}
                        style={{ padding: '6px 12px', background: '#ff6161', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;