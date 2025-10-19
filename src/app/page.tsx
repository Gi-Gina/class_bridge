import Image from "next/image";
import Hero from "./hero/page";
import About from "./about/page";

export default function Home() {
  return (
    <div>
      <Hero/>
      <About/>
    </div>
  );
}
