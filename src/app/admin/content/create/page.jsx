import ContentForm from "@/components/content/ContentForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Create Content",
};

export default function CreateContentPage() {
  return (
    <>
      <PageHeader
        title="Create Content"
        description="Create Khutbah, Lecture, Dars or other content."
      />

      <PageCard>
        <ContentForm />
      </PageCard>
    </>
  );
}