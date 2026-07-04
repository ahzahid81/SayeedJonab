"use client";

import { use } from "react";
import { useEffect, useState } from "react";

import Loader from "@/components/common/Loader";
import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";
import ProgramForm from "@/components/program/ProgramForm";

import { getProgram } from "@/services/programService";

export default function EditProgramPage({
  params,
}) {
  const { id } = use(params);

  const [program, setProgram] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadProgram();
  }, []);

  async function loadProgram() {
    setLoading(true);

    const result = await getProgram(id);

    if (result.success) {
      setProgram(result.data);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <Loader text="Loading Program..." />
    );
  }

  return (
    <>
      <PageHeader
        title="Edit Program"
        description="Update program information."
      />

      <PageCard>
        <ProgramForm
          initialData={program}
          isEdit={true}
        />
      </PageCard>
    </>
  );
}