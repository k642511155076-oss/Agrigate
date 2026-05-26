import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'warn' | 'error';
}

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export default function Toast({ toasts, removeToast }: ToastProps) {
  return (
    <div id="toast-container" className="fixed top-5 right-5 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          // Determine styling based on type
          let bgColor = 'bg-emerald-50 border-emerald-200 text-emerald-800';
          let Icon = CheckCircle2;
          if (toast.type === 'warn') {
            bgColor = 'bg-amber-50 border-amber-200 text-amber-800';
            Icon = AlertTriangle;
          } else if (toast.type === 'error') {
            bgColor = 'bg-red-50 border-red-200 text-red-800';
            Icon = X;
          }

          return (
            <motion.div
              key={toast.id}
              id={`toast-${toast.id}`}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`p-4 rounded-xl border shadow-lg flex items-start gap-3 pointer-events-auto ${bgColor}`}
            >
              <div className="flex-shrink-0 mt-0.5">
                <Icon className="w-5 h-5 flex-shrink-0" />
              </div>
              <div className="flex-grow text-sm font-medium pr-2">
                {toast.text}
              </div>
              <button
                id={`btn-close-toast-${toast.id}`}
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 hover:opacity-75 transition-opacity text-current cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
