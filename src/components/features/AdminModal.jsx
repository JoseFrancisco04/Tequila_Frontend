import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const AdminModal = ({ isOpen, onClose, onSave, product }) => {
  const [formData, setFormData] = useState({
    codeBar: '',
    name: '',
    brand: '',
    price: '',
    piecesPerBox: '',
    stock: '',
    image: ''
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    } else {
      setFormData({
        codeBar: '', name: '', brand: '', price: '', piecesPerBox: '', stock: '', image: ''
      });
    }
  }, [product, isOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(3, 37, 33, 0.6)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{ 
        width: '100%', maxWidth: '550px', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto',
        background: '#ffffff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-hover)',
        border: '1px solid rgba(27, 59, 54, 0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid rgba(27, 59, 54, 0.1)', paddingBottom: '1rem' }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', color: 'var(--color-primary)' }}>{product ? 'Editar Producto' : 'Nuevo Producto'}</h2>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="premium-input-group">
            <label>Código de Barras</label>
            <input type="text" name="codeBar" className="premium-input" value={formData.codeBar} onChange={handleChange} required disabled={!!product} />
          </div>
          <div className="premium-input-group">
            <label>Nombre</label>
            <input type="text" name="name" className="premium-input" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="premium-input-group">
            <label>Marca</label>
            <input type="text" name="brand" className="premium-input" value={formData.brand} onChange={handleChange} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="premium-input-group">
              <label>Precio ($)</label>
              <input type="number" step="0.01" name="price" className="premium-input" value={formData.price} onChange={handleChange} required />
            </div>
            <div className="premium-input-group">
              <label>Stock (Pzas)</label>
              <input type="number" name="stock" className="premium-input" value={formData.stock} onChange={handleChange} required />
            </div>
          </div>
          <div className="premium-input-group">
            <label>Piezas por Caja</label>
            <input type="number" name="piecesPerBox" className="premium-input" value={formData.piecesPerBox} onChange={handleChange} required />
          </div>
          <div className="premium-input-group">
            <label>URL de Imagen</label>
            <input type="text" name="image" className="premium-input" value={formData.image} onChange={handleChange} />
          </div>
          
          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button type="button" onClick={onClose} className="btn-ghost">Cancelar</button>
            <button type="submit" className="btn-amber">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminModal;
