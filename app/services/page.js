import PageBanner from "@/components/PageBanner";
import Services from "@/components/Services";
import Offer from "@/components/Offer";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import Faq from "@/components/Faq";
import { banners } from "@/data/hero";

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our services"
        image={banners.services.src}
        alt={banners.services.alt}
      />
      <Services />
      <Offer />
      <Process />
    </>
  );
}
