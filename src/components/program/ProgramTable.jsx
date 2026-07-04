"use client";

import Link from "next/link";

export default function ProgramTable({
  programs = [],
  onDelete,
}) {
  if (programs.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
        No programs found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">

      <table className="min-w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="px-4 py-3 text-left">
              Banner
            </th>

            <th className="px-4 py-3 text-left">
              Title
            </th>

            <th className="px-4 py-3 text-left">
              Type
            </th>

            <th className="px-4 py-3 text-left">
              Date
            </th>

            <th className="px-4 py-3 text-left">
              City
            </th>

            <th className="px-4 py-3 text-left">
              Status
            </th>

            <th className="px-4 py-3 text-center">
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {programs.map((program) => (

            <tr
              key={program._id}
              className="border-t"
            >

              <td className="px-4 py-3">

                {program.banner ? (

                  <img
                    src={program.banner}
                    alt=""
                    className="h-16 w-24 rounded-lg object-cover"
                  />

                ) : (

                  "-"
                )}

              </td>

              <td className="px-4 py-3 font-medium">

                {program.bangla?.title || "-"}

              </td>

              <td className="px-4 py-3 capitalize">

                {program.type}

              </td>

              <td className="px-4 py-3">

                {program.programDate
                  ? new Date(
                      program.programDate
                    ).toLocaleDateString()
                  : "-"}

              </td>

              <td className="px-4 py-3">

                {program.city || "-"}

              </td>

              <td className="px-4 py-3">

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    program.status === "published"
                      ? "bg-green-100 text-green-700"
                      : program.status === "completed"
                      ? "bg-blue-100 text-blue-700"
                      : program.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {program.status}
                </span>

              </td>

              <td className="px-4 py-3">

                <div className="flex justify-center gap-2">

                  <Link
                    href={`/admin/programs/edit/${program._id}`}
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => onDelete(program)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                  >
                    Delete
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}