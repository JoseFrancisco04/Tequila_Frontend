import { X, PackageOpen, Tag, Barcode } from 'lucide-react';

const ProductDetailsModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(3, 37, 33, 0.6)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1100,
      animation: 'fadeIn 0.3s ease'
    }} onClick={onClose}>
      
      <div 
        style={{ 
          width: '90%', maxWidth: '800px', maxHeight: '90vh', overflow: 'hidden',
          background: '#ffffff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-hover)',
          display: 'flex', flexDirection: 'row', position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()} // Evita que se cierre al dar clic dentro
      >
        <button 
          onClick={onClose} 
          style={{ 
            position: 'absolute', top: '15px', right: '15px', zIndex: 10,
            background: 'white', border: 'none', borderRadius: '50%', padding: '5px',
            color: 'var(--color-text-secondary)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <X size={20} />
        </button>

        {/* Lado izquierdo: Imagen */}
        <div style={{ flex: '1', backgroundColor: '#f5f4ef', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ color: 'var(--color-text-secondary)', opacity: 0.5 }}>Sin Imagen Disponible</div>
          )}
        </div>

        {/* Lado derecho: Detalles */}
        <div style={{ flex: '1.2', padding: '3rem 2rem', overflowY: 'auto' }}>
          <span style={{ 
            display: 'inline-block', padding: '4px 12px', borderRadius: '20px', 
            background: 'rgba(212, 175, 55, 0.1)', color: 'var(--color-secondary-dark)',
            fontSize: '0.85rem', fontWeight: '600', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px'
          }}>
            {product.brand}
          </span>
          
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', lineHeight: '1.2' }}>{product.name}</h2>
          
          <div style={{ fontSize: '2rem', color: 'var(--color-primary)', fontWeight: '700', marginBottom: '2rem' }}>
            ${product.price}
          </div>

          <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-text-secondary)' }}>
              <PackageOpen size={20} color="var(--color-secondary)" />
              <span><strong>Stock Disponible:</strong> {product.stock} piezas</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-text-secondary)' }}>
              <Tag size={20} color="var(--color-secondary)" />
              <span><strong>Presentación:</strong> Caja con {product.piecesPerBox} botellas</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-text-secondary)' }}>
              <Barcode size={20} color="var(--color-secondary)" />
              <span><strong>Código de Barras:</strong> {product.codeBar}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
