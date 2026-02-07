/**
 * File: components/ConfirmModal.tsx
 */
interface Props {
  isOpen: boolean;
  title: string;
  message: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }: Props) {
  if (!isOpen) return null;

  return (
    <>
      {/* El fondo oscuro (Backdrop) */}
      <div 
        className="modal-backdrop fade show" 
        onClick={onCancel}
      />

      {/* El Modal: d-block es clave para que sea visible sin el JS de Bootstrap */}
      <div 
        className="modal fade show d-block" 
        tabIndex={-1} 
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '15px' }}>
            
            <div className="modal-header border-0 pb-0 pt-4 px-4">
              <h5 className="modal-title fw-bold text-secondary">
                <i className="bi bi-exclamation-triangle-fill text-danger me-2"></i>
                {title}
              </h5>
              <button 
                type="button" 
                className="btn-close" 
                onClick={onCancel} 
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body px-4 py-3 text-secondary">
              {message}
            </div>

            <div className="modal-footer border-0 pt-0 pb-4 px-4 d-flex gap-2">
              <button 
                type="button" 
                className="btn btn-light border px-4" 
                onClick={onCancel}
              >
                Cancel·lar
              </button>
              <button 
                type="button" 
                className="btn btn-danger px-4 shadow-sm" 
                onClick={onConfirm}
              >
                Esborrar definitivament
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </>
  );
}