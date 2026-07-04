"use client";

import InputField from "@/components/common/InputField";

export default function ProgramFilters({
  filters,
  setFilters,
}) {
  function handleChange(field, value) {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function resetFilters() {
    setFilters({
      search: "",
      type: "",
      country: "",
      status: "",
      featured: false,
    });
  }

  return (
    <div className="mb-6 rounded-xl border bg-white p-6">

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">

        <InputField
          label="Search"
          name="search"
          placeholder="Title, City, Organizer..."
          value={filters.search}
          onChange={(e) =>
            handleChange(
              "search",
              e.target.value
            )
          }
        />

        <div>

          <label className="mb-2 block font-semibold">
            Program Type
          </label>

          <select
            className="w-full rounded-lg border border-gray-300 p-3"
            value={filters.type}
            onChange={(e) =>
              handleChange(
                "type",
                e.target.value
              )
            }
          >
            <option value="">All</option>
            <option value="conference">
              Conference
            </option>
            <option value="friday-khutbah">
              Friday Khutbah
            </option>
            <option value="public-lecture">
              Public Lecture
            </option>
            <option value="seminar">
              Seminar
            </option>
            <option value="course">
              Course
            </option>
            <option value="dawah-tour">
              Dawah Tour
            </option>
            <option value="ramadan-program">
              Ramadan
            </option>
            <option value="hajj-program">
              Hajj
            </option>
            <option value="umrah-program">
              Umrah
            </option>
          </select>

        </div>

        <InputField
          label="Country"
          name="country"
          value={filters.country}
          onChange={(e) =>
            handleChange(
              "country",
              e.target.value
            )
          }
        />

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
            <option value="draft">
              Draft
            </option>
            <option value="published">
              Published
            </option>
            <option value="completed">
              Completed
            </option>
            <option value="cancelled">
              Cancelled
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
          onClick={resetFilters}
          className="rounded-lg bg-gray-200 px-5 py-3 hover:bg-gray-300"
        >
          Reset Filters
        </button>

      </div>

    </div>
  );
}