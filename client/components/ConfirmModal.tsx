/**
 * @file ConfirmModal.tsx
 * @description Confirmation modal dialog for destructive actions.
 */

/**
 * Props for the confirmation modal.
 */
interface Props {
  isOpen: boolean;
  title: string;
  message: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Renders a confirmation modal dialog.
 *
 * @param {Props} props - Component props.
 * @param {boolean} props.isOpen - Whether the modal is visible.
 * @param {string} props.title - Modal title.
 * @param {React.ReactNode} props.message - Modal body content.
 * @param {() => void} props.onConfirm - Callback for confirm action.
 * @param {() => void} props.onCancel - Callback for cancel action.
 * @returns {JSX.Element | null} The modal UI or null when closed.
 */
export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }: Props) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="modal-backdrop fade show"
        onClick={onCancel}
      />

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