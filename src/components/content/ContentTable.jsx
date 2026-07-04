"use client";

import Link from "next/link";

export default function ContentTable({
    contents = [],
    onDelete,
}) {
    if (contents.length === 0) {
        return (
            <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                No content found.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-xl bg-white shadow">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="px-4 py-3 text-left">
                            Thumbnail
                        </th>

                        <th className="px-4 py-3 text-left">
                            Title
                        </th>

                        <th className="px-4 py-3 text-left">
                            Type
                        </th>

                        <th className="px-4 py-3 text-left">
                            Speaker
                        </th>

                        <th className="px-4 py-3 text-left">
                            Date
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

                    {contents.map((item) => (

                        <tr
                            key={item._id}
                            className="border-t"
                        >

                            <td className="px-4 py-3">

                                {item.thumbnail ? (

                                    <img
                                        src={item.thumbnail}
                                        alt=""
                                        className="h-14 w-20 rounded object-cover"
                                    />

                                ) : (

                                    "-"

                                )}

                            </td>

                            <td className="px-4 py-3">

                                {item.bangla?.title || "-"}

                            </td>

                            <td className="px-4 py-3 capitalize">

                                {item.type}

                            </td>

                            <td className="px-4 py-3">

                                {item.speaker || "-"}

                            </td>

                            <td className="px-4 py-3">

                                {item.khutbahDate
                                    ? new Date(
                                        item.khutbahDate
                                    ).toLocaleDateString()
                                    : "-"}

                            </td>

                            <td className="px-4 py-3">

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === "published"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                        }`}
                                >
                                    {item.status}
                                </span>

                            </td>

                            <td className="px-4 py-3">

                                <div className="flex justify-center gap-2">

                                    <Link
                                        href={`/admin/content/edit/${item._id}`}
                                        className="rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        onClick={() => onDelete(item)}
                                        className="rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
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