import { useState } from "react";
import Modal from "./Modal";

export const useConfirmationModal = () => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: null,
    confirmText: "Confirm",
    cancelText: "Cancel",
  });

  const showConfirmation = (config) => {
    setModalState({
      isOpen: true,
      title: config.title || "Confirm action",
      message: config.message || "",
      onConfirm: config.onConfirm,
      confirmText: config.confirmText || "Confirm",
      cancelText: config.cancelText || "Cancel",
    });
  };

  const hideConfirmation = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const ConfirmationModal = () => (
    <Modal isOpen={modalState.isOpen} onClose={hideConfirmation}>
      <div className="delete-confirmation">
        <h3>{modalState.title}</h3>
        <p>{modalState.message}</p>
        <div className="modal-actions">
          <button onClick={hideConfirmation} className="btn btn-secondary">
            {modalState.cancelText}
          </button>
          <button
            onClick={() => {
              modalState.onConfirm?.();
              hideConfirmation();
            }}
            className="btn btn-danger">
            {modalState.confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );

  return {
    showConfirmation,
    hideConfirmation,
    ConfirmationModal,
  };
};

export const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText,
  cancelText,
}) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose}>
      <div className="confirmation-modal">
        <h3>{title || "Confirm action"}</h3>
        <p>{message}</p>
        <div className="modal-actions">
          <button onClick={onClose} className="btn btn-secondary">
            {cancelText || "Cancel"}
          </button>
          <button
            onClick={() => {
              onConfirm?.();
              onClose();
            }}
            className="btn btn-danger">
            {confirmText || "Confirm"}
          </button>
        </div>
      </div>
    </Modal>
  );
};
