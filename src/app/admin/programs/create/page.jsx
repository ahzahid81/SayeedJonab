import ProgramForm from "@/components/program/ProgramForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Create Program",
};

export default function CreateProgramPage() {
  return (
    <>
      <PageHeader
        title="Create Program"
        description="Create a new program or event."
      />

      <PageCard>
        <ProgramForm />
      </PageCard>
    </>
  );
}