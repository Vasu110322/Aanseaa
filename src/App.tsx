import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
// Lazy-loaded Chatbot
const Chatbot = lazy(() => import('./components/Chatbot'));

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

    // Helper to safely find or create meta tags for dynamic SEO updates
    const updateMetaTag = (nameOrProperty: string, content: string, isProperty = false) => {
      const selector = isProperty
        ? `meta[property="${nameOrProperty}"]`
        : `meta[name="${nameOrProperty}"]`;
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(isProperty ? 'property' : 'name', nameOrProperty);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to safely find, update, or create canonical link
    const updateCanonicalLink = (href: string) => {
      let element = document.querySelector('link[rel="canonical"]');
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', 'canonical');
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // Helper to update JSON-LD schema
    const updateJsonLd = (schemaData: object | object[]) => {
      let element = document.getElementById('json-ld-schema');
      if (!element) {
        element = document.createElement('script');
        element.setAttribute('id', 'json-ld-schema');
        element.setAttribute('type', 'application/ld+json');
        document.head.appendChild(element);
      }
      element.textContent = JSON.stringify(schemaData);
    };

    // Dynamically update document title based on path
    const titleMap: Record<string, string> = {
      '/': 'AANSEAA - Next-Gen IT Solutions & AI Services',
      '/about': 'About Us | AANSEAA - Partner for Digital Growth & Innovation',
      '/products': 'Products & Solutions | AANSEAA - Next-Gen AI Platforms',
      '/services': 'Services | AANSEAA - Deep Tech, Custom Software & AI Automation',
      '/careers': 'Careers | AANSEAA - Join Our Robust & Growing Team',
      '/contact': 'Contact Us | AANSEAA - Let\'s Connect & Innovate',
    };
    const activeTitle = titleMap[pathname] || 'AANSEAA - Next-Gen IT Solutions & AI Services';
    document.title = activeTitle;

    // Dynamically update meta description based on path
    const descMap: Record<string, string> = {
      '/': 'Beyond Solutions — AANSEAA empowers startups and enterprises with innovative AI-driven digital services, next-gen IT solutions, custom software, and Agentic AI platforms that deliver real business outcomes.',
      '/about': 'Learn about AANSEAA, a modern technology partner dedicated to empowering businesses with AI systems, no-code platforms, and custom software engineering.',
      '/products': 'Browse ready-to-customize industry platforms for healthcare, commerce, logistics, and AI-enabled customer journeys built for real operations.',
      '/services': 'Explore our deep tech expertise, bespoke software development, IoT systems, mobile apps, and dedicated support services tailored for your enterprise.',
      '/careers': 'Join AANSEAA! Build the next generation of AI and digital systems with a robust, growing team. Explore open roles and career opportunities.',
      '/contact': 'Get in touch with AANSEAA to discuss your digital transformation journey, AI agent requirements, or custom software project.',
    };
    const activeDesc = descMap[pathname] || descMap['/'];

    // Update standard description tag
    updateMetaTag('description', activeDesc);

    // Update social Open Graph (Facebook/LinkedIn) metadata tags
    updateMetaTag('og:title', activeTitle, true);
    updateMetaTag('og:description', activeDesc, true);

    // Update social Twitter metadata tags
    updateMetaTag('twitter:title', activeTitle);
    updateMetaTag('twitter:description', activeDesc);

    // Dynamic canonical URL update
    const canonicalUrl = `https://aanseaa.com${pathname === '/' ? '' : pathname}`;
    updateCanonicalLink(canonicalUrl);
    updateMetaTag('og:url', canonicalUrl, true);
    updateMetaTag('twitter:url', canonicalUrl);

    // Core organization schema used as referential authority
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': 'https://aanseaa.com/#organization',
      'name': 'AANSEAA',
      'url': 'https://aanseaa.com',
      'logo': 'https://aanseaa.com/AANSEAA_LOGO.png',
      'image': 'https://aanseaa.com/AANSEAA_LOGO.png',
      'sameAs': [
        'https://www.linkedin.com/company/aanseaa-technologies/posts/?feedView=all',
        'https://x.com/tech_aanseaa',
        'https://www.instagram.com/tech_aanseaa/'
      ],
      'contactPoint': [
        {
          '@type': 'ContactPoint',
          'telephone': '+1-615-502-2132',
          'contactType': 'sales & support',
          'areaServed': 'US',
          'availableLanguage': 'en'
        },
        {
          '@type': 'ContactPoint',
          'telephone': '+91-96004-74842',
          'contactType': 'customer service',
          'areaServed': 'IN',
          'availableLanguage': 'en'
        }
      ],
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '677 1st floor 27th Main 13th cross HSR Layout',
        'addressLocality': 'Bangalore',
        'addressRegion': 'Karnataka',
        'postalCode': '560102',
        'addressCountry': 'IN'
      }
    };

    // Determine schemas depending on route
    const activeSchemas: object[] = [orgSchema];

    if (pathname === '/') {
      activeSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': 'https://aanseaa.com/#website',
        'name': 'AANSEAA',
        'url': 'https://aanseaa.com',
        'publisher': { '@id': 'https://aanseaa.com/#organization' },
        'description': activeDesc
      });
    } else if (pathname === '/about') {
      activeSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': 'https://aanseaa.com/about#webpage',
        'url': 'https://aanseaa.com/about',
        'name': activeTitle,
        'description': activeDesc,
        'publisher': { '@id': 'https://aanseaa.com/#organization' },
        'about': { '@id': 'https://aanseaa.com/#organization' }
      });
    } else if (pathname === '/services') {
      activeSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'AANSEAA Tech & AI Services',
        'description': activeDesc,
        'url': 'https://aanseaa.com/services',
        'numberOfItems': 12,
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'item': {
              '@type': 'Service',
              'name': 'Custom Application Development',
              'description': 'Transforming ideas into scalable, market-ready applications with end-to-end development from strategy and design to deployment.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'item': {
              '@type': 'Service',
              'name': 'Mobile & Web Application Development',
              'description': 'Delivering end-to-end mobile and web application development, including cross-platform iOS and Android apps.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'item': {
              '@type': 'Service',
              'name': 'Managed Services',
              'description': 'Strategic IT reliability, SLA-based support, network, and infrastructure management.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 4,
            'item': {
              '@type': 'Service',
              'name': 'Data Services',
              'description': 'Scalable data pipeline integration, central data repository design, and analytics solutions.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 5,
            'item': {
              '@type': 'Service',
              'name': 'IoT Development Services',
              'description': 'Middleware engineering, connected device onboarding, and cloud scaling.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 6,
            'item': {
              '@type': 'Service',
              'name': 'Intelligent Automation & AI Services',
              'description': 'Adaptive machine learning solutions, generative AI, and robotic process automation (RPA).',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 7,
            'item': {
              '@type': 'Service',
              'name': 'Digital Marketing Solutions',
              'description': 'Data-driven SEO, pay-per-click, and social media campaigns.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 8,
            'item': {
              '@type': 'Service',
              'name': 'Cybersecurity Services',
              'description': 'VAPT vulnerability assessments, endpoint protection, and industry compliance.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 9,
            'item': {
              '@type': 'Service',
              'name': 'UI/UX Design Services',
              'description': 'User research, UX architecture, interface layout designs, and user testing.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 10,
            'item': {
              '@type': 'Service',
              'name': 'QA & Automation Services',
              'description': 'Functional testing and automated test pipeline integration (Selenium, Cypress, Playwright).',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 11,
            'item': {
              '@type': 'Service',
              'name': 'DevOps and Cloud Services',
              'description': 'CI/CD pipeline design, Infrastructure as Code, Kubernetes orchestration, and server reliability.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 12,
            'item': {
              '@type': 'Service',
              'name': 'Staff Augmentation',
              'description': 'Access to ready-to-deploy dedicated software developers and QA specialists.',
              'provider': { '@id': 'https://aanseaa.com/#organization' }
            }
          }
        ]
      });
    } else if (pathname === '/products') {
      activeSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'AANSEAA Software Products & Platforms',
        'description': activeDesc,
        'url': 'https://aanseaa.com/products',
        'numberOfItems': 7,
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'item': {
              '@type': 'Product',
              'name': 'MedTech Healthcare Platform',
              'description': 'Unified EHR, appointment scheduling, teleconsultation, and billing workflows for healthcare teams.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'item': {
              '@type': 'Product',
              'name': 'Mobility Rental Car App',
              'description': 'Live vehicle availability, dynamic pricing, booking flows, and GPS tracking fleet management.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'item': {
              '@type': 'Product',
              'name': 'Commerce E-Commerce Platform',
              'description': 'Multi-vendor commerce engine with intelligent AI recommendation matching and checkout options.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 4,
            'item': {
              '@type': 'Product',
              'name': 'PropTech Home Rental Platform',
              'description': 'Property discovery listings, lease contract automation, and tenant maintenance ticket desk.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 5,
            'item': {
              '@type': 'Product',
              'name': 'FoodTech Restaurant Delivery Platform',
              'description': 'Kitchen display systems, dispatch routing, and live order tracking orchestrators.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 6,
            'item': {
              '@type': 'Product',
              'name': 'Q-Commerce Grocery Delivery System',
              'description': 'Dark store management, delivery slots, substitutes, and inventory auto-replenishment.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          },
          {
            '@type': 'ListItem',
            'position': 7,
            'item': {
              '@type': 'Product',
              'name': 'AI Doctor Platform',
              'description': 'Clinical intelligence symptom checker, diagnostic pathway assistant, and care router.',
              'brand': { '@id': 'https://aanseaa.com/#organization' }
            }
          }
        ]
      });
    } else if (pathname === '/contact') {
      activeSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': 'https://aanseaa.com/contact#webpage',
        'url': 'https://aanseaa.com/contact',
        'name': activeTitle,
        'description': activeDesc,
        'mainEntity': { '@id': 'https://aanseaa.com/#organization' }
      });
    } else if (pathname === '/careers') {
      activeSchemas.push({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': 'https://aanseaa.com/careers#webpage',
        'url': 'https://aanseaa.com/careers',
        'name': activeTitle,
        'description': activeDesc
      });
    }

    updateJsonLd(activeSchemas);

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
      <Suspense fallback={null}>
        <Chatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      </Suspense>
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
