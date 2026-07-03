import TeachersForm from "@/components/profile/TeachersForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Teachers",
};

export default function TeachersPage() {
  return (
    <>
      <PageHeader
        title="Teachers"
        description="Manage teachers and scholars."
      />

      <PageCard>
        <TeachersForm />
      </PageCard>
    </>
  );
}