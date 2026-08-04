export default function StatsCard({
  title,
  value,
  color,
}) {
  return (
    <div className="rounded-xl bg-white shadow p-6">

      <h3 className="text-gray-500">
        {title}
      </h3>

      <p
        className={`mt-2 text-3xl font-bold ${color}`}
      >
        {value}
      </p>

    </div>
  );
}