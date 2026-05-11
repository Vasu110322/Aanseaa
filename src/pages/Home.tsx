import React from 'react';
import { Box } from '@mui/material';
import Hero from '../components/Hero';
import LogoMarquee from '../components/LogoMarquee';
import ProductShowcase from '../components/ProductShowcase';
import Features from '../components/Features';
import MissionVision from '../components/MissionVision';
import OurServices from '../components/OurServices';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => {
  return (
    <Box sx={{ backgroundColor: '#000000' }}>
      <Hero />
      <LogoMarquee />
      <Features />
      <ProductShowcase />
      <MissionVision />
      <OurServices />
      <Testimonials />
    </Box>
  );
};

export default Home;
