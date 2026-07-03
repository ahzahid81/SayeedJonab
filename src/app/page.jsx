import Hero from "@/components/home/Hero";
import Biography from "@/components/home/Biography";
import LatestKhutbah from "@/components/home/LatestKhutbah";
import LatestLectures from "@/components/home/LatestLectures";
import Programs from "@/components/home/Programs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Biography />
      <LatestKhutbah />
      <LatestLectures />
      <Programs />
    </>
  );
}