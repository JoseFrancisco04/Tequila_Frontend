import { PackageOpen } from 'lucide-react';
import '../../styles/Catalog.css';

const ProductCard = ({ product, isAdmin, onEdit, onDelete, onView }) => {
  return (
    <div 
      className="product-card" 
      onClick={() => onView && onView(product)}
      style={{ cursor: onView ? 'pointer' : 'default' }}
    >
      <div className="product-image-container">
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-image"
          />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-secondary)' }}>
            <span style={{ opacity: 0.5 }}>Sin Imagen</span>
          </div>
        )}
        <div className="product-price-tag">
          ${product.price}
        </div>
      </div>
      
      <div className="product-content">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-brand">{product.brand}</p>
        
        <div className="product-stock-info">
          <PackageOpen size={18} color="var(--color-primary-light)" />
          <span>Stock: {product.stock} pzas ({product.piecesPerBox} por caja)</span>
        </div>

        {isAdmin && (
          <div className="admin-actions" onClick={e => e.stopPropagation()}>
            <button onClick={() => onEdit(product)} className="btn-ghost" style={{ flex: 1, padding: '8px' }}>Editar</button>
            <button onClick={() => onDelete(product.codeBar)} className="btn-ghost" style={{ flex: 1, padding: '8px', color: '#ba1a1a', borderColor: '#ba1a1a' }}>Eliminar</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
