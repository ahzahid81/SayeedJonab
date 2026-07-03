export default function AdminDashboard() {
  const cards = [
    {
      title: "Biography",
      value: 1,
      color: "bg-blue-600",
    },
    {
      title: "Khutbah",
      value: 0,
      color: "bg-green-600",
    },
    {
      title: "Lectures",
      value: 0,
      color: "bg-purple-600",
    },
    {
      title: "Programs",
      value: 0,
      color: "bg-orange-500",
    },
    {
      title: "Gallery",
      value: 0,
      color: "bg-pink-600",
    },
    {
      title: "Articles",
      value: 0,
      color: "bg-red-600",
    },
  ];

  return (
    <div>

      <h2 className="text-3xl font-bold mb-8">
        Dashboard
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {cards.map((card) => (

          <div
            key={card.title}
            className={`${card.color} rounded-xl p-6 text-white shadow-lg`}
          >

            <h3 className="text-lg">
              {card.title}
            </h3>

            <h1 className="text-5xl font-bold mt-4">
              {card.value}
            </h1>

          </div>

        ))}

      </div>

      <div className="mt-10 rounded-xl bg-white p-6 shadow">

        <h3 className="text-xl font-bold mb-4">
          Welcome
        </h3>

        <p className="text-gray-600 leading-8">
          Welcome to Islamic Scholar CMS.
          Use the left sidebar to manage Biography,
          Khutbah, Lectures, Programs,
          Gallery, Articles and Website Settings.
        </p>

      </div>

    </div>
  );
}