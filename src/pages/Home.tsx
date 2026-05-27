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
    <Box
      sx={{
        background: (theme) => `
          radial-gradient(circle at top right, rgba(124, 58, 237, 0.15), transparent 35%),
          radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.08), transparent 30%),
          ${theme.palette.mode === 'light' ? '#F8FAFC' : '#000000'}
        `,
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
