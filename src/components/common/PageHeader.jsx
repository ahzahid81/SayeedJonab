export default function PageHeader({
  title,
  description,
}) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
        Admin Panel
      </p>

      <h1 className="mt-2 text-3xl font-black text-slate-950">
        {title}
      </h1>

      {description && (
        <p className="mt-3 max-w-2xl text-slate-500">
          {description}
        </p>
      )}

    </div>
  );
}
