import SeoForm from "@/components/profile/SeoForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "SEO",
};

export default function SeoPage() {
  return (
    <>
      <PageHeader
        title="SEO"
        description="Manage profile SEO settings."
      />

      <PageCard>
        <SeoForm />
      </PageCard>
    </>
  );
}