import { useCallback, useState } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import WhatsAppButton from './components/layout/WhatsAppButton.jsx';
import Hero from './components/sections/Hero.jsx';
import Categories from './components/sections/Categories.jsx';
import ProductCatalogue from './components/sections/ProductCatalogue.jsx';
import About from './components/sections/About.jsx';
import WhyChooseUs from './components/sections/WhyChooseUs.jsx';
import Contact from './components/sections/Contact.jsx';
import ProductModal from './components/products/ProductModal.jsx';
import { scrollToId } from './utils/scroll.js';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [detailProduct, setDetailProduct] = useState(null);
  // { product, nonce } — nonce forces the enquiry form to re-apply the product each time
  const [enquiry, setEnquiry] = useState(null);

  const handleSelectCategory = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    scrollToId('products');
  }, []);

  const handleEnquire = useCallback((product) => {
    setDetailProduct(null);
    setEnquiry({ product, nonce: Date.now() });
    scrollToId('contact');
  }, []);

  const closeDetails = useCallback(() => setDetailProduct(null), []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink">
      <a
        href="#products"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:bg-fire focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to products
      </a>

      <Navbar />

      <main>
        <Hero />
        <Categories onSelectCategory={handleSelectCategory} />
        <ProductCatalogue
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onViewDetails={setDetailProduct}
          onEnquire={handleEnquire}
        />
        <About />
        <WhyChooseUs />
        <Contact enquiry={enquiry} />
      </main>

      <Footer />
      <WhatsAppButton />
      <ProductModal product={detailProduct} onClose={closeDetails} onEnquire={handleEnquire} />
    </div>
  );
}
