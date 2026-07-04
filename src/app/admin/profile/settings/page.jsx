import SettingsForm from "@/components/profile/SettingsForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Profile Settings",
};

export default function ProfileSettingsPage() {
  return (
    <>
      <PageHeader
        title="Profile Settings"
        description="Manage profile visibility and publishing settings."
      />

      <PageCard>
        <SettingsForm />
      </PageCard>
    </>
  );
}