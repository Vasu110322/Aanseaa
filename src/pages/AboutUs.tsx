import React, { useRef } from 'react';
import { Box, Container, Typography, alpha } from '@mui/material';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import WhoWeAreSection from '../components/about_us/WhoWeAreSection';
import WhyChooseUs from '../components/about_us/WhyChooseUs';
import MissionVision from '../components/about_us/MissionVision';
import { revealUp, staggerReveal } from '../design';


const AboutUs: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 160]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -40]);

  return (
    <Box sx={{ backgroundColor: '#000000', overflow: 'hidden', position: 'relative' }}>

      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Box
          ref={heroRef}
          sx={{
            minHeight: { xs: 400, md: 540 },
            display: 'flex',
            alignItems: 'center',
            pt: { xs: 10, md: 16 },
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            component={motion.div}
            style={{ y: heroImageY, scale: 1.1 }}
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: 0.15,
              filter: 'brightness(0.4) blur(4px)',
            }}
          />

          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
            <motion.div
              style={{ y: heroContentY }}
              initial="hidden"
              animate="visible"
              variants={staggerReveal}
            >
              <Box sx={{ maxWidth: 880 }}>
                <motion.div variants={revealUp}>
                  <Box
                    component={motion.span}
                    whileHover={{ scale: 1.05 }}
                    sx={{
                      display: 'inline-flex', alignItems: 'center', gap: 1,
                      px: 2.5, py: 0.8, mb: 3.5,
                      borderRadius: '999px',
                      border: '1px solid rgba(124, 58, 237, 0.35)',
                      backgroundColor: 'rgba(124, 58, 237, 0.1)',
                      backdropFilter: 'blur(8px)',
                      cursor: 'default',
                    }}
                  >
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#7C3AED', boxShadow: '0 0 8px #7C3AED' }} />
                    <Typography sx={{
                      color: 'rgba(255,255,255,0.85)', fontSize: '0.82rem', fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}>
                      About Aanseaa
                    </Typography>
                  </Box>
                </motion.div>

                <motion.div variants={revealUp}>
                  <Typography
                    variant="h1"
                    sx={{
                      mt: 1,
                      fontWeight: 800,
                      letterSpacing: '-0.04em',
                      lineHeight: 1.08,
                      pb: 0.5,
                      fontSize: { xs: '3rem', sm: '4rem', md: '5.5rem' },
                      background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      mb: 3,
                    }}
                  >
                    We build modern{' '}
                    <Box
                      component="em"
                      sx={{
                        display: 'inline',
                        fontStyle: 'italic',
                        fontWeight: 400,
                        background: 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        backgroundSize: '200%',
                        animation: 'shimmer 5s ease infinite',
                        pr: '0.08em',
                        '@keyframes shimmer': {
                          '0%': { backgroundPosition: '0%' },
                          '100%': { backgroundPosition: '200%' },
                        }
                      }}
                    >
                      digital experiences
                    </Box>
                  </Typography>
                </motion.div>

                <motion.div variants={revealUp}>
                  <Typography
                    variant="h5"
                    sx={{
                      color: alpha('#fff', 0.7),
                      maxWidth: 720,
                      mb: 5,
                      lineHeight: 1.6,
                      fontWeight: 400,
                      fontSize: { xs: '1.1rem', md: '1.4rem' },
                    }}
                  >
                    We combine design, engineering and strategy to deliver scalable products and services that empower businesses globally.
                  </Typography>
                </motion.div>
              </Box>
            </motion.div>
          </Container>
        </Box>

        {/* Content Sections */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <WhoWeAreSection />
          <MissionVision />
          <WhyChooseUs />
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;
