import React from 'react';
import { Box } from '@mui/material';
import Hero from '../components/home/Hero';
import LogoMarquee from '../components/home/LogoMarquee';
import ProductShowcase from '../components/home/ProductShowcase';
import OurServices from '../components/home/OurServices';
import Testimonials from '../components/home/Testimonials';
import WaveBackground from '../components/home/WaveBackground';

const Home: React.FC = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        width: '100%',
      }}
    >
      <Hero />
      <Box sx={{ position: 'relative', width: '100%', zIndex: 1, backgroundColor: 'transparent' }}>
        <WaveBackground />
        <LogoMarquee />
        <ProductShowcase />
        <OurServices />
        <Testimonials />
      </Box>
    </Box>
  );
};

export default Home;

