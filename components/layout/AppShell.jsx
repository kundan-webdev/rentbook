'use client';
// components/layout/AppShell.jsx
// Wraps every page with Header + BottomNav + Toast context

import Header   from './Header';
import BottomNav from './BottomNav';
import Toast    from './Toast';
import { useToast } from '@/hooks/useToast';
import { createContext, useContext } from 'react';

// Toast context so any child can call toast()
export const ToastContext = createContext(() => {});
export const useAppToast = () => useContext(ToastContext);

export default function AppShell({ children }) {
  const { toastMsg, toastVisible, toast } = useToast();

  return (
    <ToastContext.Provider value={toast}>
      <Header />
      <main className="max-w-[1300px] mx-auto px-10 py-9 pb-28 md:pb-10">
        {children}
      </main>
      <BottomNav />
      <Toast message={toastMsg} visible={toastVisible} />
    </ToastContext.Provider>
  );
}
