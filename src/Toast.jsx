import React, { useState, useCallback } from 'react';
import { HiX, HiCheckCircle, HiExclamation, HiInformationCircle } from 'react-icons/hi';

export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    
    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, duration);
    }
    
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, showToast, removeToast };
};

function Toast({ toasts, removeToast }) {
  const typeConfig = {
    success: {
      bg: 'bg-green-500',
      icon: HiCheckCircle,
      text: 'text-white'
    },
    error: {
      bg: 'bg-red-500',
      icon: HiExclamation,
      text: 'text-white'
    },
    info: {
      bg: 'bg-blue-500',
      icon: HiInformationCircle,
      text: 'text-white'
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {toasts.map(toast => {
        const config = typeConfig[toast.type] || typeConfig.info;
        const Icon = config.icon;
        
        return (
          <div
            key={toast.id}
            className={`${config.bg} ${config.text} px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-max animate-slide-in`}
          >
            <Icon className="text-xl" />
            <span className="font-medium">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-2 hover:opacity-80 transition"
            >
              <HiX className="text-xl" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Toast;
