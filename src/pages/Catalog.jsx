import { useState, useEffect } from 'react';
import { getProducts } from '../services/tequilaService';
import ProductCard from '../components/features/ProductCard';
import ProductDetailsModal from '../components/features/ProductDetailsModal';
import { GlassWater } from 'lucide-react';
import '../styles/Catalog.css';

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="container">
      <div className="catalog-header">
        <h1 className="catalog-title">Nuestra Selección</h1>
        <p className="catalog-subtitle">
          Descubre la más fina colección de tequilas. Desde los blancos más puros hasta los añejos más complejos, seleccionados cuidadosamente para ti.
        </p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem', color: 'var(--color-secondary)' }}>
          <GlassWater size={40} className="animate-pulse" />
        </div>
      ) : products.length > 0 ? (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard 
              key={product.codeBar} 
              product={product} 
              isAdmin={false} 
              onView={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem', borderRadius: 'var(--radius-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-primary)', fontSize: '24px', marginBottom: '8px' }}>No hay productos disponibles por el momento</h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>Vuelve más tarde para descubrir nuestra nueva selección.</p>
        </div>
      )}

      <ProductDetailsModal 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        product={selectedProduct} 
      />
    </div>
  );
};

export default Catalog;
