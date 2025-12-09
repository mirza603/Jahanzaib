import Preloader from "../components/Preloader";
import BannerSection from "../components/BannerSection";
import TextSliderOne from "../components/TextSliderOne";
import AboutSection from "../components/AboutSection";
import TextSliderTwo from "../components/TextSliderTwo";
import AwardsSection from "../components/AwardsSection";
import ProjectsSection from "../components/ProjectsSection";
import ProjectMeetingSection from "../components/ProjectMeetingSection";
import ServicesSection from "../components/ServicesSection";
import ProcessSection from "../components/ProcessSection";
import TestimonialSection from "../components/TestimonialSection";
import BlogSection from "../components/BlogSection";
import FooterSection from "../components/FooterSection";
import SubSidebar from "../components/SubSidebar";
import ScrollToTop from "../components/ScrollToTop";
import Stats from "@components/components/Stats";

export default function Home() {
  return (
    <>
      <Preloader />
      <BannerSection />
      <TextSliderOne />
      <AboutSection />
      <TextSliderTwo />
      <Stats />
      {/* <AwardsSection /> */}
      {/* <ProjectsSection /> */}
      <ProjectMeetingSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialSection />
      {/* <BlogSection /> */}
      <FooterSection />
      <SubSidebar />
      <ScrollToTop />
    </>
  );
}
