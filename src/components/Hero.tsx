import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import heroImage from '../assets/hero.png';

export interface HeroProps {
  headline?: string;
  subheadline?: string;
  primaryCtaText?: string;
}

const Hero: React.FC<HeroProps> = ({
  headline = 'Boost your business with our smart minds today!',
  subheadline = 'Beyond Solutions AANSEAA, Empowers Startups and Enterprises with Innovative Digital Services',
  primaryCtaText = 'Get Started',
}) => {
  return (
    <Box
      sx={{
        pt: { xs: 14, md: 20 },
        pb: { xs: 10, md: 14 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: '78vh', md: '86vh' },
        backgroundImage: `linear-gradient(to bottom, rgba(8,8,8,0.15) 0%, rgba(8,8,8,0.70) 55%, rgba(8,8,8,1) 100%), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Typography
          variant="overline"
          sx={{
            color: 'text.secondary',
            fontWeight: 700,
            letterSpacing: 2,
            display: 'block',
            mb: 2,
          }}
        >
          Grow your business with us
        </Typography>

        <Typography variant="h1" component="h1" sx={{ fontWeight: 500, mb: 2 }}>
          {headline}
        </Typography>

        <Typography
          variant="subtitle1"
          sx={{
            maxWidth: '780px',
            mx: 'auto',
            fontWeight: 500,
            color: 'text.secondary',
          }}
        >
          {subheadline}
        </Typography>

        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
          <Button variant="contained" color="secondary" size="large" sx={{ px: 4, borderRadius: 999 }}>
            {primaryCtaText}
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
