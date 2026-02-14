import Header from "./components/Header";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Flow from "./components/Flow";
import FAQ from "./components/FAQ";
import Access from "./components/Access";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Features />
        <Pricing />
        <Flow />
        <FAQ />
        <Access />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
