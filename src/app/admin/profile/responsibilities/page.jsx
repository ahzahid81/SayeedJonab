import ResponsibilitiesForm from "@/components/profile/ResponsibilitiesForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Responsibilities",
};

export default function ResponsibilitiesPage() {
  return (
    <>
      <PageHeader
        title="Responsibilities"
        description="Manage current and previous responsibilities."
      />

      <PageCard>
        <ResponsibilitiesForm />
      </PageCard>
    </>
  );
}