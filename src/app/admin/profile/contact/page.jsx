import ContactForm from "@/components/profile/ContactForm";

import PageCard from "@/components/common/PageCard";
import PageHeader from "@/components/common/PageHeader";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Manage contact information."
      />

      <PageCard>
        <ContactForm />
      </PageCard>
    </>
  );
}