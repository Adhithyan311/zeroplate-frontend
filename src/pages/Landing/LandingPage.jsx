import Navbar from "../../components/common/Navbar";
import Hero from "../../components/landing/Hero";
import HowItWorks from "../../components/landing/HowItWorks";
import Impact from "../../components/landing/Impact";
import Rewards from "../../components/landing/Rewards";
import Testimonials from "../../components/landing/Testimonials";
import Footer from "../../components/common/Footer";
import Partners from "../../components/landing/Partners";
import Faq from "../../components/landing/Faq";
import CallToAction from "../../components/landing/CallToAction";
function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Impact />
      <Rewards />
      <Testimonials />
      <Partners />
      <Faq />
      <CallToAction />
      <Footer />
    </>
  );
}

export default LandingPage;