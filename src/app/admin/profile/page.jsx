import BasicInformationForm from "@/components/profile/BasicInformationForm";

import PageHeader from "@/components/common/PageHeader";
import PageCard from "@/components/common/PageCard";

export const metadata = {
  title: "Basic Information",
};

export default function BasicInformationPage() {
  return (
    <>
      <PageHeader
        title="Basic Information"
        description="Manage scholar basic information."
      />

      <PageCard>
        <BasicInformationForm />
      </PageCard>
    </>
  );
}