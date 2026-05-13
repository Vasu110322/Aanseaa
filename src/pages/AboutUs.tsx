import React, { useRef, useEffect } from 'react';
import { Box, Container, Typography, alpha, useTheme, Button, Stack } from '@mui/material';
import { motion, useReducedMotion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import WhoWeAreSection from '../components/about_us/WhoWeAreSection';
import WhyChooseUs from '../components/about_us/WhyChooseUs';
import GroupCompanies from '../components/about_us/GroupCompanies';
import { gradientTextSx, revealUp, staggerReveal } from '../design';

const ModernGlowBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: '#030014', // Deep space background
      }}
    >
      {/* Architectural Grid */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
        }}
      />

      {/* Floating Orbs - Top Left (Violet) */}
      <Box
        component={motion.div}
        animate={{
          x: [0, 40, 0],
          y: [0, 60, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        sx={{
          position: 'absolute',
          top: '-10%',
          left: '-5%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#7C3AED', 0.15)} 0%, transparent 70%)`,
          filter: 'blur(100px)',
        }}
      />

      {/* Floating Orbs - Bottom Right (Blue) */}
      <Box
        component={motion.div}
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        sx={{
          position: 'absolute',
          bottom: '5%',
          right: '-10%',
          width: '45vw',
          height: '45vw',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#3B82F6', 0.12)} 0%, transparent 70%)`,
          filter: 'blur(120px)',
        }}
      />

      {/* Interactive Mouse Follow Glow */}
      <Box
        component={motion.div}
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        sx={{
          position: 'absolute',
          width: '35vw',
          height: '35vw',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha('#A855F7', 0.08)} 0%, transparent 70%)`,
          filter: 'blur(80px)',
        }}
      />

      {/* Noise Texture Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </Box>
  );
};

const AboutUs: React.FC = () => {
  const theme = useTheme();
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 160]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -40]);

  return (
    <Box sx={{ bgcolor: '#030014', overflow: 'hidden', position: 'relative' }}>
      {/* Premium Modern Background */}
      <ModernGlowBackground />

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
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '3rem', sm: '4rem', md: '5.5rem' },
                      fontWeight: 900,
                      color: '#fff',
                      lineHeight: 1,
                      mb: 3,
                      letterSpacing: '-0.02em',
                      textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                    }}
                  >
                    We build modern{' '}
                    <Box component="span" sx={gradientTextSx(theme)}>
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

                <motion.div variants={revealUp}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                      variant="contained"
                      size="large"
                      sx={{
                        height: 56,
                        px: 4,
                        borderRadius: '999px',
                        fontSize: '1rem',
                        fontWeight: 700,
                        textTransform: 'none',
                        backgroundColor: '#7C3AED',
                        boxShadow: '0 10px 30px rgba(124, 58, 237, 0.3)',
                        '&:hover': {
                          backgroundColor: '#6D28D9',
                          boxShadow: '0 15px 40px rgba(124, 58, 237, 0.4)',
                        }
                      }}
                    >
                      Our Services
                    </Button>
                  </Stack>
                </motion.div>
              </Box>
            </motion.div>
          </Container>
        </Box>

        {/* Content Sections with Scroll Transitions */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <WhoWeAreSection />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <WhyChooseUs />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <GroupCompanies />
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default AboutUs;
