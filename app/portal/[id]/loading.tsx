export default function PortalLoading() {
  return (
    <div className="max-w-4xl mx-auto px-8 py-10 space-y-6 animate-pulse">
      <div className="h-8 bg-gray-100 rounded-lg w-1/3" />
      <div className="h-4 bg-gray-100 rounded w-2/3" />
      <div className="space-y-3 mt-8">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-gray-100 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
