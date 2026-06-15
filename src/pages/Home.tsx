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
          radial-gradient(circle at top right, rgba(0, 124, 196, 0.15), transparent 35%),
          radial-gradient(circle at bottom left, rgba(102, 182, 229, 0.08), transparent 30%),
          ${theme.palette.background.default}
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
