import HomeHero from "@/components/home-hero";
import HomeExplore, { HomeFeatured } from "@/components/home-explore";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeFeatured />
      <HomeExplore />
    </>
  );
}
