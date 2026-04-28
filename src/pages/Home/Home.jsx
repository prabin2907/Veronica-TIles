import { useEffect } from 'react';
import Hero from '../../components/Hero/Hero';
import Marquee from '../../components/Marquee/Marquee';
import About from '../../components/About/About';
import Collections from '../../components/Collections/Collections';
import WhyUs from '../../components/WhyUs/WhyUs';
import Reviews from '../../components/Reviews/Reviews';
import Contact from '../../components/Contact/Contact';
import Footer from '../../components/Footer/Footer';
import { useReveal } from '../../hooks/useReveal';

export default function Home() {
  useReveal('home');

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Collections />
      <WhyUs />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
