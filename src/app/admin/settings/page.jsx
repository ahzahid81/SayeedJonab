import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

import WebsiteSettingsForm from "@/components/settings/WebsiteSettingsForm";

export const metadata = {
  title: "Website Settings",
};

export default function WebsiteSettingsPage() {
  return (
    <>
      <PageHeader
        title="Website Settings"
        description="Manage your website information, contact details and footer."
      />

      <PageCard>
        <WebsiteSettingsForm />
      </PageCard>
    </>
  );
}