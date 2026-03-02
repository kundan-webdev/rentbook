'use client';
// components/layout/Toast.jsx

export default function Toast({ message, visible }) {
  return (
    <div
      aria-live="polite"
      role="status"
      className={`fixed left-1/2 z-[999] pointer-events-none whitespace-nowrap
        bg-[#1A1611] text-[#F5F0E8] px-6 py-3 rounded-full text-sm font-medium
        shadow-2xl transition-all duration-300
        -translate-x-1/2
        bottom-24 md:bottom-8
        ${visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4'
        }`}
    >
      {message}
    </div>
  );
}
