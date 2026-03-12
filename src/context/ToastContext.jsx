import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();
export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ message, type = 'success', icon = '✓' }) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, icon }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
};

const ToastContainer = ({ toasts, removeToast }) => {
  if (!toasts.length) return null;
  return (
    <div className="toast-container" style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: 200,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      pointerEvents: 'none',
    }}>
      {toasts.map(toast => (
        <Toast key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
};

const Toast = ({ toast, onRemove }) => {
  const bgColor = toast.type === 'wishlist' ? 'var(--sage)' : toast.type === 'remove' ? '#fff' : 'var(--yellow)';

  return (
    <div
      onClick={() => onRemove(toast.id)}
      style={{
        pointerEvents: 'all',
        backgroundColor: bgColor,
        border: '2px solid var(--black)',
        boxShadow: '4px 4px 0 0 var(--black)',
        padding: '0.75rem 1.25rem',
        fontFamily: 'var(--font-heading)',
        fontWeight: 800,
        fontSize: '0.9rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        cursor: 'pointer',
        minWidth: '240px',
        animation: 'toastIn 0.2s cubic-bezier(0.4, 0, 0.2, 1) both',
        color: 'var(--black)',
      }}
    >
      <span style={{ fontSize: '1.1rem' }}>{toast.icon}</span>
      {toast.message}
    </div>
  );
};
