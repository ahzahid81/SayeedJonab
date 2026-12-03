import { getSiteSettings } from "@/lib/homepage";

import ContactView from "@/components/contact/ContactView";

// Refresh this page from the database at most every 60 seconds, so
// changes made in the admin panel appear without a new deployment.
export const revalidate = 60;

export const metadata = {
  title: "Contact",
  description:
    "Contact Sayeed Bin Nuruzzaman Al Madani for lectures, khutbahs, seminars and Islamic programs.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return <ContactView settings={settings} />;
}
