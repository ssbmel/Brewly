import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import BeanLineup from "@/components/BeanLineup";
import SubscriptionPlans from "@/components/SubscriptionPlans";
import SubscriptionForm from "@/components/SubscriptionForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandStory />
      <BeanLineup />
      <SubscriptionPlans />
      <SubscriptionForm />
      <Footer />
    </>
  );
}
