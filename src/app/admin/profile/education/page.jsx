import EducationForm from "@/components/profile/EducationForm";

import PageHeader from "@/components/common/PageHeader";
import PageCard from "@/components/common/PageCard";

export const metadata = {
  title: "Education",
};

export default function EducationPage() {
  return (
    <>
      <PageHeader
        title="Education"
        description="Manage scholar educational qualifications."
      />

      <PageCard>
        <EducationForm />
      </PageCard>
    </>
  );
}