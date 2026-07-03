import BiographyForm from "@/components/profile/BiographyForm";

import PageHeader from "@/components/common/PageHeader";
import PageCard from "@/components/common/PageCard";

export const metadata = {
  title: "Biography",
};

export default function BiographyPage() {
  return (
    <>
      <PageHeader
        title="Biography"
        description="Manage scholar biography."
      />

      <PageCard>
        <BiographyForm />
      </PageCard>
    </>
  );
}