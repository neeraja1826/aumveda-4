import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import AyurvedicWellness from './components/AyurvedicWellness';
import Process from './components/Process';
import Projects from './components/Projects';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

// Modals
import ContactModal from './components/ContactModal';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import AboutModal from './components/AboutModal';
import AyurvedicProductModal from './components/AyurvedicProductModal';
import DoshaQuizModal from './components/DoshaQuizModal';
import CartDrawer from './components/CartDrawer';

import { CheckCircle2 } from 'lucide-react';
import { portfolioData } from './data/portfolioData';

export default function App() {
  // Modal states
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Ayurvedic & Cart states
  const [selectedAyurvedicProduct, setSelectedAyurvedicProduct] = useState(null);
  const [isDoshaQuizOpen, setIsDoshaQuizOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      ...portfolioData.ayurvedicProducts[0],
      quantity: 1
    }
  ]);

  // Toast state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Cart operations
  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity }];
      }
    });
    showToast(`Added "${product.title}" to your sacred bag.`);
  };

  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    showToast('Item removed from your sacred bag.');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenContactWithService = (service) => {
    setSelectedServiceForContact(service);
    setIsContactOpen(true);
  };

  const handleOpenContact = () => {
    setSelectedServiceForContact(null);
    setIsContactOpen(true);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="portfolio-app-root">
      {/* Top Sticky Navigation */}
      <Navbar
        onOpenContact={handleOpenContact}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* 2. About Me Section */}
        <About
          onOpenAboutDetails={() => setIsAboutOpen(true)}
        />

        {/* 3. Services Section */}
        <Services
          onSelectService={handleOpenContactWithService}
        />

        {/* 4. Work Process Section */}
        <Process />

        {/* 5. Recent Projects / Selected Work Section */}
        <Projects
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenAllProjects={() => setSelectedProject(portfolioData.projects[0])}
        />

        {/* 6. Ayurvedic Products & Wellness Rituals Section */}
        <AyurvedicWellness
          onSelectProduct={(product) => setSelectedAyurvedicProduct(product)}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onOpenDoshaQuiz={() => setIsDoshaQuizOpen(true)}
        />

        {/* 7. Metrics & Stats Banner */}
        <Stats />

        {/* 8. Testimonials Section */}
        <Testimonials />

        {/* 9. Call to Action & Contact Banner */}
        <ContactCTA
          onOpenContact={handleOpenContact}
        />
      </main>

      {/* 10. Footer */}
      <Footer onShowToast={showToast} />

      {/* Modals & Dialogs */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialService={selectedServiceForContact}
        onShowToast={showToast}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={handleOpenContact}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onShowToast={showToast}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onOpenContact={handleOpenContact}
      />

      {/* Ayurvedic Specific Modals */}
      <AyurvedicProductModal
        product={selectedAyurvedicProduct}
        onClose={() => setSelectedAyurvedicProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <DoshaQuizModal
        isOpen={isDoshaQuizOpen}
        onClose={() => setIsDoshaQuizOpen(false)}
        onSelectProduct={(product) => setSelectedAyurvedicProduct(product)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onShowToast={showToast}
      />

      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast-message">
            <CheckCircle2 size={18} />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
