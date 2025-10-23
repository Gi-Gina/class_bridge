import Hero from "./(HomePage)/hero/page";
import About from "./(HomePage)/about/page";
import Footer from "./(HomePage)/footer/page";
import HowItWorks from "./(HomePage)/howitwork/page";
import Navigation from "./(HomePage)/navigation/page";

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
