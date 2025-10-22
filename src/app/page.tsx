
import Hero from "./hero/page";
import About from "./about/page";
import Footer from "./footer/page";
import HowItWorks from "./howitwork/page";
import Navigation from "./navigation/page";

export default function Home() {
  return (
    <div>
      <Navigation/>
      <Hero/>
      <HowItWorks/>
      <About/>
      <Footer/>
    </div>

  );
}
