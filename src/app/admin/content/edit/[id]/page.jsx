"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import PageHeader from "@/components/common/PageHeader";
import PageCard from "@/components/common/PageCard";
import Button from "@/components/common/Button";
import Loader from "@/components/common/Loader";

import ContentTable from "@/components/content/ContentTable";
import DeleteContentDialog from "@/components/content/DeleteContentDialog";

import {
  getContents,
  deleteContent,
} from "@/services/contentService";

export default function ContentPage() {
  const [contents, setContents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deleting, setDeleting] =
    useState(false);

  const [selected, setSelected] =
    useState(null);

  useEffect(() => {
    loadContents();
  }, []);

  async function loadContents() {
    setLoading(true);

    const result = await getContents();

    if (result.success) {
      setContents(result.data);
    }

    setLoading(false);
  }

  async function handleDelete() {
    if (!selected) return;

    setDeleting(true);

    const result = await deleteContent(
      selected._id
    );

    if (result.success) {
      setContents((prev) =>
        prev.filter(
          (item) =>
            item._id !== selected._id
        )
      );

      setSelected(null);
    }

    setDeleting(false);
  }

  return (
    <>
      <PageHeader
        title="Content"
        description="Manage all contents."
      />

      <PageCard>

        <div className="mb-6 flex justify-end">

          <Link href="/admin/content/create">

            <Button>
              + New Content
            </Button>

          </Link>

        </div>

        {loading ? (
          <Loader text="Loading..." />
        ) : (
          <ContentTable
            contents={contents}
            onDelete={setSelected}
          />
        )}

      </PageCard>

      <DeleteContentDialog
        open={!!selected}
        loading={deleting}
        onClose={() =>
          setSelected(null)
        }
        onConfirm={handleDelete}
      />
    </>
  );
}