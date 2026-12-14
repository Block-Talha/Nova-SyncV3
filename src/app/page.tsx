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
  "Digital Marketing Agency for Service Businesses",
  "Reach potential customers through Google, Facebook and Instagram. Compare agency fees, plan your website and follow up on enquiries with WhatsApp.",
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
