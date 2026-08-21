import React, { useState } from 'react';

export default function Tooltip({ children, content, title, position = 'top', className = '' }) {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  return (
    <span 
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div 
          role="tooltip"
          className={`absolute z-50 w-64 p-3 text-xs leading-relaxed text-slate-900 bg-white rounded-xl border border-slate-200 shadow-xl ${positionClasses[position]} animate-in fade-in zoom-in-95 duration-150 pointer-events-none`}
        >
          {title && (
            <div className="font-bold text-indigo-600 mb-1 flex items-center gap-1.5">
              <span>💡</span>
              <span>{title}</span>
            </div>
          )}
          <div className="text-slate-600">{content}</div>
          <div className="absolute w-2 h-2 bg-white border-slate-200 rotate-45 -bottom-1 left-1/2 -translate-x-1/2 border-b border-r" />
        </div>
      )}
    </span>
  );
}
