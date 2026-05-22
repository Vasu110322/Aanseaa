import React from 'react';
import { Box } from '@mui/material';
import Hero from '../components/Hero';
import LogoMarquee from '../components/LogoMarquee';
import ProductShowcase from '../components/ProductShowcase';
import Features from '../components/Features';
import MissionVisionOverview from '../components/MissionVisionOverview';
import OurServices from '../components/OurServices';
import Testimonials from '../components/Testimonials';

const Home: React.FC = () => {
  return (
    <Box sx={{ backgroundColor: 'background.default' }}>
      <Hero />
      <LogoMarquee />
      <Features />
      <ProductShowcase />
      <MissionVisionOverview />
      <OurServices />
      <Testimonials />
    </Box>
  );
};

export default Home;
