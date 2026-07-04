"use client";

import InputField from "@/components/common/InputField";

export default function ContentFilters({
  filters,
  setFilters,
}) {
  function handleChange(field, value) {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleReset() {
    setFilters({
      search: "",
      type: "",
      status: "",
      featured: false,
    });
  }

  return (
    <div className="mb-6 rounded-xl border bg-white p-6">

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

        <InputField
          label="Search"
          name="search"
          placeholder="Title, Speaker..."
          value={filters.search}
          onChange={(e) =>
            handleChange("search", e.target.value)
          }
        />

        <div>

          <label className="mb-2 block font-semibold">
            Type
          </label>

          <select
            className="w-full rounded-lg border border-gray-300 p-3"
            value={filters.type}
            onChange={(e) =>
              handleChange("type", e.target.value)
            }
          >
            <option value="">All</option>
            <option value="khutbah">Khutbah</option>
            <option value="lecture">Lecture</option>
            <option value="dars">Dars</option>
            <option value="series">Series</option>
            <option value="interview">Interview</option>
            <option value="short-video">
              Short Video
            </option>
          </select>

        </div>

        <div>

          <label className="mb-2 block font-semibold">
            Status
          </label>

          <select
            className="w-full rounded-lg border border-gray-300 p-3"
            value={filters.status}
            onChange={(e) =>
              handleChange(
                "status",
                e.target.value
              )
            }
          >
            <option value="">All</option>
            <option value="published">
              Published
            </option>
            <option value="draft">
              Draft
            </option>
          </select>

        </div>

        <div className="flex items-end">

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={filters.featured}
              onChange={(e) =>
                handleChange(
                  "featured",
                  e.target.checked
                )
              }
            />

            Featured Only

          </label>

        </div>

      </div>

      <div className="mt-6">

        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg bg-gray-200 px-5 py-3 hover:bg-gray-300"
        >
          Reset Filters
        </button>

      </div>

    </div>
  );
}