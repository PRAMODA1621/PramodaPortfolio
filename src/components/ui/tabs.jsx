import { useState } from 'react';

export function Tabs({ children }) {
  return <div>{children}</div>;
}

export function TabsList({ children, className }) {
  return <div className={className}>{children}</div>;
}

export function TabsTrigger({ children, value, className, onClick }) {
  return (
    <button onClick={() => onClick?.(value)} className={`px-3 py-1 rounded-lg hover:bg-gray-700 ${className}`}>
      {children}
    </button>
  );
}

export function TabsContent({ children }) {
  return <div>{children}</div>;
}
