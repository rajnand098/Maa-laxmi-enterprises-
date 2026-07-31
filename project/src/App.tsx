import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Hero } from '@/components/sections/Hero';
import { Categories } from '@/components/sections/Categories';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { About } from '@/components/sections/About';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Counters } from '@/components/sections/Counters';
import { Brands } from '@/components/sections/Brands';
import { Testimonials } from '@/components/sections/Testimonials';
import { CustomerReviews } from '@/components/sections/CustomerReviews';
import { BulkOrderProcess } from '@/components/sections/BulkOrderProcess';
import { BulkQuotation } from '@/components/sections/BulkQuotation';
import { DealerCTA } from '@/components/sections/DealerCTA';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { ProductsPage } from '@/components/pages/ProductsPage';

type Route = 'home' | 'products';

function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    window.location.hash.startsWith('#/products') ? 'products' : 'home'
  );
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.startsWith('#/products') ? 'products' : 'home');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

function App() {
  const route = useHashRoute();

  // Scroll to top when switching to the products route.
  useEffect(() => {
    if (route === 'products') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [route]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {route === 'products' ? (
          <ProductsPage />
        ) : (
          <>
            <Hero />
            <WhyChooseUs />
            <Categories />
            <FeaturedProducts />
            <About />
            <Counters />
            <Brands />
            <Testimonials />
            <CustomerReviews />
            <BulkOrderProcess />
            <BulkQuotation />
            <DealerCTA />
            <FAQ />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
