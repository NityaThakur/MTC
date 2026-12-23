import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";
import Quote from "@/components/Quote";
import { banners } from "@/data/hero";

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact us"
        image={banners.contact.src}
        alt={banners.contact.alt}
      />
      <Contact />
      <Quote />
    </>
  );
}
