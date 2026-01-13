export default function LoadingSpinner({ loading }) {
  if (!loading) return null;

  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <div className="h-12 w-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>

      <p className="text-sm text-gray-500 mt-4">Analisando currículo...</p>
    </div>
  );
}
