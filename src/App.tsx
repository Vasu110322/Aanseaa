import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

// Lazy-loaded Pages
const Home = lazy(() => import('./pages/Home'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const Products = lazy(() => import('./pages/Products'));
const Services = lazy(() => import('./pages/Services'));
const Careers = lazy(() => import('./pages/Careers'));
const ContactUs = lazy(() => import('./pages/ContactUs'));

const PageLoader = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      width: '100%',
      backgroundColor: 'transparent',
    }}
  >
    <CircularProgress size={40} sx={{ color: '#007CC4' }} />
  </Box>
);

// function PlaceholderPage({ title }: { title: string }) {
//   return (
//     <Box sx={{ py: 12, px: 2, maxWidth: 560, mx: 'auto' }}>
//       <Typography variant="h4" component="h1" gutterBottom>
//         {title}
//       </Typography>
//       <Typography variant="body1" color="text.secondary">
//         This destination is ready to be wired to your HR or identity provider.
//       </Typography>
//     </Box>
//   );
// }

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Reset immediately
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Dynamically update document title based on path
    const titleMap: Record<string, string> = {
      '/': 'AANSEAA - Next-Gen IT Solutions & AI Services',
      '/about': 'About Us | AANSEAA - Partner for Digital Growth & Innovation',
      '/products': 'Products & Solutions | AANSEAA - Next-Gen AI Platforms',
      '/services': 'Services | AANSEAA - Deep Tech, Custom Software & AI Automation',
      '/careers': 'Careers | AANSEAA - Join Our Robust & Growing Team',
      '/contact': 'Contact Us | AANSEAA - Let\'s Connect & Innovate',
    };
    document.title = titleMap[pathname] || 'AANSEAA - Next-Gen IT Solutions & AI Services';

    // Ensure scroll resets after React has committed the new layout
    const timeoutId = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);

    return () => clearTimeout(timeoutId);
  }, [pathname]);
  return null;
}

function AppLayout() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
      <ScrollToTop />
      <Navbar onChatToggle={() => setIsChatOpen((prev) => !prev)} />
      <Box component="main" sx={{ flexGrow: 1, pt: 0 }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/products" element={<Products />} />
            <Route path="/services" element={<Services />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>
        </Suspense>
      </Box>
      <Footer />
      <Chatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </Box>
  );
}

const App: React.FC = () => {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
};

export default App;
