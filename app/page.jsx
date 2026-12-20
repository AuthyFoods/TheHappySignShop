import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import Products from "@/components/Products";
import WhyChoose from "@/components/WhyChoose";
import CustomBanner from "@/components/CustomBanner";
import HowItWorks from "@/components/HowItWorks";
import Occasions from "@/components/Occasions";
import Featured from "@/components/Featured";
import BulkCTA from "@/components/BulkCTA";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActions from "@/components/FloatingActions";
import CursorGlow from "@/components/CursorGlow";
import ClickBurst from "@/components/ClickBurst";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <ScrollProgress />
      <CursorGlow />
      <ClickBurst />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Marquee />
        <Products />
        <WhyChoose />
        <CustomBanner />
        <HowItWorks />
        <Occasions />
        <Featured />
        <BulkCTA />
        <Testimonials />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
