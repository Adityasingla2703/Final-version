import React from 'react';

export default function Badge({ children, variant = 'primary', size = 'sm', className = '' }) {
  const variantStyles = {
    primary: 'bg-indigo-50 text-indigo-700 border-indigo-200 font-semibold',
    cyan: 'bg-sky-50 text-sky-700 border-sky-200 font-semibold',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold',
    amber: 'bg-amber-50 text-amber-700 border-amber-200 font-semibold',
    purple: 'bg-purple-50 text-purple-700 border-purple-200 font-semibold',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200 font-medium'
  };

  const sizeStyles = {
    xs: 'text-[10px] px-1.5 py-0.5',
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
}
