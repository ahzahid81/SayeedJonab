import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import LatestContentSection from "@/components/home/LatestContentSection";
import ProgramsSection from "@/components/home/ProgramsSection";
import ContactSection from "@/components/home/ContactSection";

import { getHomepageData } from "@/lib/homepage";

export const metadata = {
  title: "Home",
};

export default async function HomePage() {
  const {
    profile,
    contents,
    programs,
    settings,
  } = await getHomepageData();

  return (
    <>
      <HeroSection
        profile={profile}
        contents={contents}
        programs={programs}
        settings={settings}
      />

      <AboutSection profile={profile} />

      <LatestContentSection
        contents={contents}
      />

      <ProgramsSection
        programs={programs}
      />

      <ContactSection
        profile={profile}
        settings={settings}
      />
    </>
  );
}
