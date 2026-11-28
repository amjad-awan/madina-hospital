import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuickInfo from "@/components/QuickInfo";
import Services from "@/components/Services";
import CampBanner from "@/components/CampBanner";
import Departments from "@/components/Departments";
import Doctors from "@/components/Doctors";
import Stats from "@/components/Stats";
import Timetable from "@/components/Timetable";
import Appointment from "@/components/Appointment";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import LatestNews from "@/components/News";

export default function Home() {
  return (
    <>
      <Header />
      <main>

        <Hero />
        <QuickInfo />
        <Services />
        <CampBanner />
        <Departments />
        <Doctors />
        <Stats />
        <Timetable />
        
        <Appointment />
        <Testimonials/>
        <LatestNews/>
      </main>
      <Footer />
    </>
  );
}
