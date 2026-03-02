'use client';
// hooks/useToast.js
import { useState, useCallback } from 'react';

export function useToast() {
  const [toastMsg,     setToastMsg]     = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const toast = useCallback((msg, duration = 2800) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), duration);
  }, []);

  return { toastMsg, toastVisible, toast };
}
