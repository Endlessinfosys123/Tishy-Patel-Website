import { Hero } from "@/components/sections/Hero";
import { AboutSnapshot } from "@/components/sections/AboutSnapshot";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { FeaturedAchievements } from "@/components/sections/FeaturedAchievements";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { HomeCTA } from "@/components/sections/HomeCTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <AboutSnapshot />
      <BrandsSection />
      <StatsBar />
      <FeaturedAchievements />
      <BlogPreview />
      <HomeCTA />
    </div>
  );
}
