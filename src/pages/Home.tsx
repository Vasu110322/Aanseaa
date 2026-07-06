import React from 'react';
import { Box } from '@mui/material';
import Hero from '../components/home/Hero';
import LogoMarquee from '../components/home/LogoMarquee';
import ProductShowcase from '../components/home/ProductShowcase';
import Features from '../components/home/Features';
import MissionVisionOverview from '../components/home/MissionVisionOverview';
import OurServices from '../components/home/OurServices';
import Testimonials from '../components/home/Testimonials';

const Home: React.FC = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
      }}
    >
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
