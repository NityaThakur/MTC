import PageBanner from "@/components/PageBanner";
import About from "@/components/About";
import Process from "@/components/Process";
import Members from "@/components/Members";
import { banners } from "@/data/hero";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About us"
        image={banners.about.src}
        alt={banners.about.alt}
      />
      <About />
      <Process />
      <Members />
    </>
  );
}
