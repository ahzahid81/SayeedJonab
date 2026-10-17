import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import LatestContentSection from "@/components/home/LatestContentSection";
import ProgramsSection from "@/components/home/ProgramsSection";

import { getHomepageData } from "@/lib/homepage";

export const metadata = {
  description:
    "Official website of Sayeed Bin Nuruzzaman Al Madani. Khutbahs, lectures, dars, programs and Islamic resources.",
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
        settings={settings}
      />

      <AboutSection profile={profile} />

      <LatestContentSection
        contents={contents}
      />

      <ProgramsSection
        programs={programs}
      />
    </>
  );
}
