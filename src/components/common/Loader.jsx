export default function Loader({
  text = "Loading...",
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12">

      <div
        className="
          h-10
          w-10
          animate-spin
          rounded-full
          border-4
          border-green-700
          border-t-transparent
        "
      />

      <p className="mt-4 text-gray-600">
        {text}
      </p>

    </div>
  );
}