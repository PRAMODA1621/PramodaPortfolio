export function Button({ children, className }) {
  return (
    <button className={`px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl ${className}`}>
      {children}
    </button>
  );
}
