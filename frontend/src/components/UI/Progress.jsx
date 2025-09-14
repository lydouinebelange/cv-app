export function Progress({ value, className }) {
  return (
    <div className={`bg-gray-200 rounded-full h-3 ${className}`}>
      <div
        className="bg-indigo-600 h-3 rounded-full transition-all"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}
