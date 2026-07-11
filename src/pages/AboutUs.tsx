import React, { useRef } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import WhoWeAreSection from '../components/about_us/WhoWeAreSection';
import WhyChooseUs from '../components/about_us/WhyChooseUs';
import MissionVision from '../components/about_us/MissionVision';
import Features from '../components/home/Features';
import { revealUp, staggerReveal } from '../design';



const AboutUs: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroContentY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -40]);

  return (
    <Box sx={{
      backgroundColor: 'background.default',
      overflow: 'hidden',
      position: 'relative',
    }}>

      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Box
          ref={heroRef}
          sx={{
            minHeight: { xs: 'auto', md: 'clamp(400px, 55vh, 600px)' },
            display: 'flex',
            alignItems: 'center',
            pt: { xs: 12, md: 15 },
            pb: { xs: 1, md: 6 },
            position: 'relative',
            overflow: 'hidden',
          }}
        >


          {/* Grain texture overlay */}
          <Box
            sx={{
              position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
              opacity: 0.03,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: '128px 128px',
            }}
          />





          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
            <motion.div
              style={{ y: heroContentY }}
              initial="hidden"
              animate="visible"
              variants={staggerReveal}
            >
              <Box sx={{ maxWidth: 880, mx: 'auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <motion.div variants={revealUp}>
                  <Box
                    component={motion.span}
                    whileHover={{ scale: 1.05 }}
                    sx={{
                      display: 'inline-flex', alignItems: 'center', gap: 1,
                      px: { xs: 1.8, sm: 2.5 },
                      py: { xs: 0.6, sm: 0.8 },
                      mb: { xs: 2, sm: 2.5 }, // Reduced mb from 3.5 to 2.5
                      borderRadius: '999px',
                      border: '1px solid rgba(0, 124, 196, 0.35)',
                      backgroundColor: 'rgba(0, 124, 196, 0.1)',
                      backdropFilter: 'blur(8px)',
                      cursor: 'default',
                      transition: 'box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
                      '&:hover': { boxShadow: '0 0 16px rgba(0, 124, 196,0.28)' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                        animation: 'pringRingAboutUs 2s ease-out infinite',
                        '@keyframes pringRingAboutUs': {
                          '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(0, 99, 166, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
                          '70%': { boxShadow: '0 0 0 8px rgba(102, 182, 229, 0)' },
                          '100%': { boxShadow: '0 0 0 0px rgba(102, 182, 229, 0)' },
                        }
                      }}
                    />
                    <Typography sx={{
                      color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                      fontSize: { xs: '0.72rem', sm: '0.82rem' },
                      fontWeight: 600,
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
                      fontWeight: 700,
                      letterSpacing: '-0.04em',
                      lineHeight: 1.08,
                      pb: 0.5,
                      fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' },
                      color: 'text.primary',
                      mb: 2.5, // Reduced from 3 to 2.5
                    }}
                  >
                    We build modern{' '}
                    <Box
                      component="span"
                      sx={{
                        display: 'inline',
                        background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        backgroundSize: '200%',
                        animation: 'shimmer 5s ease infinite',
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
                    sx={{
                      color: 'text.secondary',
                      maxWidth: 640,
                      mx: 'auto',
                      mb: { xs: 2.5, sm: 4 },
                      lineHeight: 1.6,
                      fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                    }}
                  >
                    We combine design, engineering and strategy to deliver scalable products and services that empower businesses globally.
                  </Typography>
                </motion.div>
              </Box>
            </motion.div>
          </Container>

          {/* Bottom gradient fade to next section */}
          <Box sx={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: { xs: 60, md: 140 }, zIndex: 1,
            background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
            pointerEvents: 'none',
          }} />
        </Box>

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
