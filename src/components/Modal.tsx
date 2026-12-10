type ModalProps = {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
};

function Modal({ title, children, onClose }: ModalProps) {
  return (
    <dialog open className="project-modal">
      <div className="modal-header">
        <h2>{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close modal">
          ×
        </button>
      </div>

      <div className="modal-content">{children}</div>
    </dialog>
  );
}

export default Modal;