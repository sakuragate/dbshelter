import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Risk } from "@/components/Risk";
import { Cases } from "@/components/Cases";
import { Overview } from "@/components/Overview";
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
        <Risk />
        <Cases />
        <Overview />
        <Environment />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
