"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import Button from "@/components/common/Button";
import Loader from "@/components/common/Loader";
import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

import ProgramFilters from "@/components/program/ProgramFilters";
import ProgramTable from "@/components/program/ProgramTable";
import DeleteProgramDialog from "@/components/program/DeleteProgramDialog";
import Pagination from "@/components/program/Pagination";

import {
  getPrograms,
  deleteProgram,
} from "@/services/programService";

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deleting, setDeleting] =
    useState(false);

  const [selectedProgram, setSelectedProgram] =
    useState(null);

  const [page, setPage] = useState(1);

  const perPage = 10;

  const [filters, setFilters] = useState({
    search: "",
    type: "",
    country: "",
    status: "",
    featured: false,
  });

  useEffect(() => {
    loadPrograms();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  async function loadPrograms() {
    setLoading(true);

    const result = await getPrograms();

    if (result.success) {
      setPrograms(result.data || []);
    }

    setLoading(false);
  }

  async function handleDelete() {
    if (!selectedProgram) return;

    setDeleting(true);

    const result = await deleteProgram(
      selectedProgram._id
    );

    if (result.success) {
      setPrograms((prev) =>
        prev.filter(
          (item) =>
            item._id !== selectedProgram._id
        )
      );

      setSelectedProgram(null);
    }

    setDeleting(false);
  }

  const filteredPrograms = useMemo(() => {
    return programs.filter((item) => {
      const search =
        filters.search.toLowerCase();

      const title =
        item?.bangla?.title?.toLowerCase() ||
        "";

      const city =
        item?.city?.toLowerCase() || "";

      const organizer =
        item?.organizer?.toLowerCase() ||
        "";

      const country =
        item?.country?.toLowerCase() || "";

      const matchesSearch =
        title.includes(search) ||
        city.includes(search) ||
        organizer.includes(search);

      const matchesType =
        !filters.type ||
        item.type === filters.type;

      const matchesCountry =
        !filters.country ||
        country.includes(
          filters.country.toLowerCase()
        );

      const matchesStatus =
        !filters.status ||
        item.status === filters.status;

      const matchesFeatured =
        !filters.featured ||
        item.featured;

      return (
        matchesSearch &&
        matchesType &&
        matchesCountry &&
        matchesStatus &&
        matchesFeatured
      );
    });
  }, [programs, filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredPrograms.length / perPage
    )
  );

  const paginatedPrograms =
    filteredPrograms.slice(
      (page - 1) * perPage,
      page * perPage
    );

  return (
    <>
      <PageHeader
        title="Programs"
        description="Manage all programs and events."
      />

      <PageCard>

        <div className="mb-6 flex items-center justify-between">

          <div>

            <h2 className="text-xl font-bold">
              All Programs
            </h2>

            <p className="text-sm text-gray-500">
              Total: {filteredPrograms.length}
            </p>

          </div>

          <Link href="/admin/programs/create">

            <Button>
              + New Program
            </Button>

          </Link>

        </div>

        <ProgramFilters
          filters={filters}
          setFilters={setFilters}
        />

        {loading ? (
          <Loader text="Loading Programs..." />
        ) : (
          <>
            <ProgramTable
              programs={paginatedPrograms}
              onDelete={setSelectedProgram}
            />

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}

      </PageCard>

      <DeleteProgramDialog
        open={!!selectedProgram}
        loading={deleting}
        onClose={() =>
          setSelectedProgram(null)
        }
        onConfirm={handleDelete}
      />
    </>
  );
}