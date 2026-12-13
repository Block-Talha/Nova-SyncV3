import { CoreCapabilities } from "@/components/CoreCapabilities";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import NovaSyncIntro from "@/components/NovaSyncIntro";
import { Services } from "@/components/Services";
import { TargetedSectors } from "@/components/TargetedSectors";
import { Team } from "@/components/Team";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "Digital Marketing Agency in Pakistan",
  "Attract enquiries with Meta Ads, Google Ads and local SEO. Explore Nova Sync’s services for businesses in Pakistan and abroad and compare fees in PKR.",
);

export default function Home() {
  return (
    <>
      <NovaSyncIntro />
      <Nav />
      <main className="relative z-10 pt-20">
        <Hero />
        <Services />
        <TargetedSectors />
        <Team />
        <CoreCapabilities />
      </main>
      <Footer />
    </>
  );
}
