import React, { useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import type { Variants } from 'framer-motion';
import PremiumHeroBackground from '../PremiumHeroBackground';

const FONT = '"Plus Jakarta Sans", "Inter", "Roboto", sans-serif';

function AnimatedGetInTouchBadge() {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: -16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'inline-flex', justifyContent: 'center' }}
    >
      <Box
        component={motion.span}
        whileHover={{ scale: 1.05 }}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          px: { xs: 1.8, sm: 2.5 },
          py: { xs: 0.6, sm: 0.8 },
          mb: { xs: 3, sm: 4 },
          borderRadius: '999px',
          border: '1px solid rgba(0, 124, 196, 0.35)',
          backgroundColor: 'rgba(0, 124, 196, 0.12)',
          cursor: 'default',
          transition: 'box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
          '&:hover': { boxShadow: '0 0 16px rgba(0, 124, 196,0.25)' },
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
            animation: 'pringRingContact 2s ease-out infinite',
            '@keyframes pringRingContact': {
              '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(0, 99, 166, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
              '70%': { boxShadow: '0 0 0 8px rgba(102, 182, 229, 0)' },
              '100%': { boxShadow: '0 0 0 0px rgba(102, 182, 229, 0)' },
            }
          }}
        />
        <Typography
          sx={{
            color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
            fontSize: { xs: '0.72rem', sm: '0.82rem' },
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            fontFamily: FONT,
          }}
        >
          Get in Touch
        </Typography>
      </Box>
    </motion.div>
  );
}

const ContactUsHero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const springY = useSpring(heroY, { stiffness: 60, damping: 20 });

  return (
    <Box ref={heroRef} sx={{ position: 'relative', overflow: 'hidden', backgroundColor: 'transparent' }}>
      <PremiumHeroBackground />
      <motion.div style={{ y: springY, opacity: heroOpacity, position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            pt: { xs: 12, md: 15 },
            pb: { xs: 5, sm: 6, md: 8 },
            px: { xs: 2, sm: 3, md: 6 },
            textAlign: 'center',
          }}
        >
          <AnimatedGetInTouchBadge />

          <Box sx={{ mb: 0 }}>
            <Typography
              variant="h1"
              sx={{
                fontFamily: FONT,
                fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' },
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: '-0.04em',
                mb: 2,
                pb: 0.5,
                color: 'text.primary',
                display: 'inline-block',
              }}
            >
              Let's{' '}
              <Box
                component="span"
                sx={{
                  display: 'inline',
                  background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '200%',
                  animation: 'shimmer-contact 5s ease infinite',
                  pr: '0.08em',
                  '@keyframes shimmer-contact': {
                    '0%': { backgroundPosition: '0%' },
                    '100%': { backgroundPosition: '200%' }
                  }
                }}
              >
                Connect
              </Box>
            </Typography>
          </Box>

          <Typography
            sx={{
              color: 'text.secondary',
              fontFamily: FONT,
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
              maxWidth: 640,
              mx: 'auto',
              lineHeight: 1.6,
              px: { xs: 1, sm: 0 },
            }}
          >
            We bridge the gap between complex technology and human intuition.
          </Typography>
        </Box>
      </motion.div>
    </Box>
  );
};

export default ContactUsHero;
