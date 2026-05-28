import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/tequilaService';
import ProductCard from '../components/features/ProductCard';
import AdminModal from '../components/features/AdminModal';
import ConfirmModal from '../components/features/ConfirmModal';
import { Plus, Package } from 'lucide-react';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchProducts();
  }, [navigate]);

  const handleAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (codeBar) => {
    const product = products.find(p => p.codeBar === codeBar);
    setProductToDelete(product);
  };

  const confirmDelete = async () => {
    if (productToDelete) {
      try {
        await deleteProduct(productToDelete.codeBar);
        setProductToDelete(null);
        fetchProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
        alert('Error al eliminar el producto');
      }
    }
  };

  const handleSave = async (formData) => {
    try {
      if (editingProduct) {
        await updateProduct(formData.codeBar, formData);
      } else {
        await createProduct(formData);
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert('Error al guardar el producto. Asegúrate de que el código de barras no esté duplicado.');
    }
  };

  return (
    <div className="container">
      <div className="admin-header">
        <div>
          <h2 className="admin-title">Panel de Administración</h2>
          <p className="admin-subtitle">Gestiona el inventario de tequilas</p>
        </div>
        <button onClick={handleAdd} className="btn-amber">
          <Plus size={20} /> Nuevo Producto
        </button>
      </div>

      <div className="admin-kpi-card">
        <div className="admin-kpi-icon">
          <Package size={24} />
        </div>
        <div className="admin-kpi-text">
          Total de productos en inventario:
          <span className="admin-kpi-value">{products.length}</span>
        </div>
      </div>

      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.codeBar} 
            product={product} 
            isAdmin={true} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        ))}
      </div>

      <AdminModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave} 
        product={editingProduct} 
      />

      <ConfirmModal 
        isOpen={!!productToDelete} 
        onClose={() => setProductToDelete(null)} 
        onConfirm={confirmDelete} 
        itemName={productToDelete?.name || 'este producto'} 
      />
    </div>
  );
};

export default AdminDashboard;
