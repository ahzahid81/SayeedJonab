export default function PageCard({
  children,
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:p-7">
      {children}
    </div>
  );
}
