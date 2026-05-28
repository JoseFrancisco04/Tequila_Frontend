import { AlertTriangle, X } from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, itemName }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(3, 37, 33, 0.6)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1100,
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{ 
        width: '100%', maxWidth: '400px', padding: '2rem',
        background: '#ffffff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-hover)',
        border: '1px solid rgba(27, 59, 54, 0.1)', textAlign: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '-1rem' }}>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
        
        <div style={{ color: '#e63946', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
          <AlertTriangle size={48} />
        </div>
        
        <h3 style={{ margin: '0 0 1rem 0', fontFamily: 'var(--font-serif)', color: 'var(--color-primary)' }}>
          Confirmar Eliminación
        </h3>
        
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          ¿Estás seguro de que deseas eliminar <strong>{itemName}</strong>? Esta acción no se puede deshacer.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '0.5rem 1rem' }}>
            Cancelar
          </button>
          <button onClick={onConfirm} className="btn-amber" style={{ padding: '0.5rem 1rem', background: '#e63946', color: '#fff', boxShadow: 'none' }}>
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
