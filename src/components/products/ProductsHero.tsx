import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import PremiumHeroBackground from '../PremiumHeroBackground';

const FONT = '"Plus Jakarta Sans", "Inter", "Roboto", sans-serif';

const ProductsHero: React.FC = () => {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 12, md: 15 },
        pb: { xs: 5, sm: 6, md: 8 },
        backgroundColor: 'transparent',
      }}
    >
      <PremiumHeroBackground />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          sx={{ textAlign: 'center' }}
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
                animation: 'pringRingProducts 2s ease-out infinite',
                '@keyframes pringRingProducts': {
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
              Our Products
            </Typography>
          </Box>

          <Typography
            variant="h1"
            sx={{
              fontFamily: FONT,
              fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' },
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.04em',
              mb: 3,
              color: 'text.primary',
            }}
          >
            Industry products built for{' '}
            <Box
              component="span"
              sx={{
                display: 'inline',
                pr: '0.22em',
                background: (theme) => theme.palette.mode === 'light'
                  ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)'
                  : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                backgroundSize: '200%',
                animation: 'shimmer-products 5s ease infinite',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                '@keyframes shimmer-products': {
                  '0%': { backgroundPosition: '0%' },
                  '100%': { backgroundPosition: '200%' }
                }
              }}
            >
              real operations
            </Box>
          </Typography>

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
            Explore our ready-to-customize platforms for enterprise AI security, orchestration, and industry-focused automation.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductsHero;
