import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Overview } from "@/components/Overview";
import { Mechanism } from "@/components/Mechanism";
import { Environment } from "@/components/Environment";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <a className="skip" href="#main">
        本文へ移動
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Overview />
        <Mechanism />
        <Environment />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
