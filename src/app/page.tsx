import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Projects } from '@/components/sections/projects';
import { Clients } from '@/components/sections/clients';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';

// The whole website is this one page; sections appear in this order.
export default function Home() {
  return (
    <div className="min-h-screen w-full font-sans">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Clients />
      <Leadership />
      <Contact />
      <Footer />
    </div>
  );
}
