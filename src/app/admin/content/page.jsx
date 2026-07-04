"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import Button from "@/components/common/Button";
import Loader from "@/components/common/Loader";
import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

import ContentFilters from "@/components/content/ContentFilters";
import ContentTable from "@/components/content/ContentTable";
import DeleteContentDialog from "@/components/content/DeleteContentDialog";
import Pagination from "@/components/content/Pagination";

import {
  deleteContent,
  getContents,
} from "@/services/contentService";

export default function ContentPage() {
  const [contents, setContents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deleting, setDeleting] = useState(false);

  const [selectedContent, setSelectedContent] =
    useState(null);

  const [page, setPage] = useState(1);

  const perPage = 10;

  const [filters, setFilters] = useState({
    search: "",
    type: "",
    status: "",
    featured: false,
  });

  useEffect(() => {
    loadContents();
  }, []);

  async function loadContents() {
    setLoading(true);

    const result = await getContents();

    if (result.success) {
      setContents(result.data || []);
    }

    setLoading(false);
  }

  async function handleDelete() {
    if (!selectedContent) return;

    setDeleting(true);

    const result = await deleteContent(
      selectedContent._id
    );

    if (result.success) {
      setContents((prev) =>
        prev.filter(
          (item) =>
            item._id !== selectedContent._id
        )
      );

      setSelectedContent(null);
    }

    setDeleting(false);
  }

  const filteredContents = useMemo(() => {
    return contents.filter((item) => {
      const search =
        filters.search.toLowerCase();

      const title =
        item?.bangla?.title?.toLowerCase() ||
        "";

      const speaker =
        item?.speaker?.toLowerCase() || "";

      const mosque =
        item?.mosque?.toLowerCase() || "";

      const tags = Array.isArray(item.tags)
        ? item.tags.join(" ").toLowerCase()
        : "";

      const matchesSearch =
        title.includes(search) ||
        speaker.includes(search) ||
        mosque.includes(search) ||
        tags.includes(search);

      const matchesType =
        !filters.type ||
        item.type === filters.type;

      const matchesStatus =
        !filters.status ||
        item.status === filters.status;

      const matchesFeatured =
        !filters.featured ||
        item.featured;

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesFeatured
      );
    });
  }, [contents, filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredContents.length / perPage
    )
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const paginatedContents =
    filteredContents.slice(
      (page - 1) * perPage,
      page * perPage
    );

  return (
    <>
      <PageHeader
        title="Content"
        description="Manage Khutbah, Lectures, Dars and other Islamic content."
      />

      <PageCard>
        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold">
              All Contents
            </h2>

            <p className="text-sm text-gray-500">
              Total: {filteredContents.length}
            </p>
          </div>

          <Link href="/admin/content/create">
            <Button>
              + New Content
            </Button>
          </Link>

        </div>

        <ContentFilters
          filters={filters}
          setFilters={setFilters}
        />

        {loading ? (
          <Loader text="Loading contents..." />
        ) : (
          <>
            <ContentTable
              contents={paginatedContents}
              onDelete={setSelectedContent}
            />

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </PageCard>

      <DeleteContentDialog
        open={!!selectedContent}
        loading={deleting}
        onClose={() =>
          setSelectedContent(null)
        }
        onConfirm={handleDelete}
      />
    </>
  );
}