import React from 'react';
import { Box } from '@mui/material';
import Hero from '../components/Hero';
import ProductShowcase from '../components/ProductShowcase';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import MissionVision from '../components/MissionVision';

const Home: React.FC = () => {
  return (
    <Box>
      <Hero />
      <ProductShowcase />
      <Features />
      <MissionVision />
      <Testimonials />
    </Box>
  );
};

export default Home;
