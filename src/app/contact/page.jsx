import { getSiteSettings } from "@/lib/homepage";

import ContactView from "@/components/contact/ContactView";

export const metadata = {
  title: "Contact",
  description:
    "Contact Sayeed Bin Nuruzzaman Al Madani for lectures, khutbahs, seminars and Islamic programs.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return <ContactView settings={settings} />;
}
