"use client";

import { use } from "react";
import { useEffect, useState } from "react";

import Loader from "@/components/common/Loader";
import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";
import ContentForm from "@/components/content/ContentForm";

import { getContent } from "@/services/contentService";

export default function EditContentPage({
  params,
}) {
  const { id } = use(params);

  const [content, setContent] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    let active = true;

    async function loadContent() {
      setLoading(true);

      const result = await getContent(id);

      if (active && result.success) {
        setContent(result.data);
      }

      if (active) setLoading(false);
    }

    loadContent();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <Loader text="Loading Content..." />
    );
  }

  return (
    <>
      <PageHeader
        title="Edit Content"
        description="Update content information."
      />

      <PageCard>
        <ContentForm
          initialData={content}
          isEdit={true}
        />
      </PageCard>
    </>
  );
}
