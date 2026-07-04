import SocialLinksForm from "@/components/profile/SocialLinksForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Social Links",
};

export default function SocialPage() {
  return (
    <>
      <PageHeader
        title="Social Links"
        description="Manage official social media accounts."
      />

      <PageCard>
        <SocialLinksForm />
      </PageCard>
    </>
  );
}