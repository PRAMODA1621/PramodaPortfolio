export function Card({ children, className }) {
  return (
    <div className={`p-4 rounded-xl bg-gray-900 border border-gray-800 ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children }) {
  return <div>{children}</div>;
}
