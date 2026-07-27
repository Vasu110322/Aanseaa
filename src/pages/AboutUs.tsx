import React from 'react';
import { Box } from '@mui/material';
import AboutUsHero from '../components/about_us/AboutUsHero';
import WhoWeAreSection from '../components/about_us/WhoWeAreSection';
import WhyChooseUs from '../components/about_us/WhyChooseUs';
import MissionVision from '../components/about_us/MissionVision';
import Features from '../components/home/Features';

const AboutUs: React.FC = () => {
  return (
    <Box sx={{
      backgroundColor: 'transparent',
      overflow: 'hidden',
      position: 'relative',
    }}>

      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <AboutUsHero />

        {/* Content Sections */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <WhoWeAreSection />
          <MissionVision />
          <Features />
          <WhyChooseUs />
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;
