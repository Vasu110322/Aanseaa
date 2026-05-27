import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';
import { eyebrowSx } from '../design';
import AdjustIcon from '@mui/icons-material/Adjust';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import DiamondOutlinedIcon from '@mui/icons-material/DiamondOutlined';


const ACCENT = '#7C3AED';

const overviewData = [
  {
    title: 'Our Mission',
    heading: 'Provide profitable products to customers',
    description: 'We build solutions that empower organizations to operate efficiently and effectively, enabling individuals to achieve remarkable feats.',
    icon: AdjustIcon,
  },
  {
    title: 'Our Vision',
    heading: 'To evolve innovative and sustainable solutions',
    description: 'Our vision is to fulfill the worldwide demand for IT services and solutions while supporting companies whose values align with ours.',
    icon: AutoAwesomeOutlinedIcon,
  },
  {
    title: 'Core Values',
    heading: 'Enhancing the quality of everyday operations',
    description: 'Our commitment is to bring a consultative and innovative approach to tackle every organizational challenge with 100% client satisfaction.',
    icon: DiamondOutlinedIcon,
  }
];

const MissionVisionOverview: React.FC = () => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: 'transparent',
        position: 'relative',
      }}
    >

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          sx={{ textAlign: 'left', mb: { xs: 3, md: 4 }, maxWidth: 860 }}
        >
          <Typography
            component="span"
            sx={eyebrowSx}
          >
            What Drives Us
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              pb: 0.5,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.2rem' },
              background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Where vision{' '}
            <Box
              component="em"
              sx={{
                display: 'inline',
                fontStyle: 'italic',
                fontWeight: 400,
                background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200%',
                animation: 'shimmer 5s ease infinite',
                pr: '0.08em',
                '@keyframes shimmer': {
                  '0%': { backgroundPosition: '0%' },
                  '100%': { backgroundPosition: '200%' },
                },
              }}
            >
              meets innovation.
            </Box>
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 4,
          }}
        >
          {overviewData.map((item, index) => {
            const Icon = item.icon;
            return (
              <Box
                key={item.title}
                component={motion.div}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                sx={{
                  position: 'relative',
                  p: 4,
                  borderRadius: '24px',
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(17, 17, 17, 0.4)',
                  backdropFilter: 'blur(20px)',
                  border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.12)' : 'rgba(255, 255, 255, 0.06)'}`,
                  boxShadow: (theme) => theme.palette.mode === 'light' 
                    ? '0 10px 30px -10px rgba(124, 58, 237, 0.05)' 
                    : '0 20px 40px -15px rgba(0, 0, 0, 0.3)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'rgba(124,58,237,0.45)',
                    transform: 'translateY(-6px)',
                    boxShadow: (theme) => theme.palette.mode === 'light'
                      ? '0 20px 40px -10px rgba(124, 58, 237, 0.18)'
                      : '0 30px 60px -15px rgba(0, 0, 0, 0.6), 0 0 50px rgba(124, 58, 237, 0.15)',
                    '& .icon-wrapper': {
                      background: (theme) => theme.palette.mode === 'light' 
                        ? 'linear-gradient(135deg, #6d28d9, #7c3aed)' 
                        : 'linear-gradient(135deg, #7c3aed, #c084fc)',
                      borderColor: 'transparent',
                      color: '#FFFFFF',
                      transform: 'scale(1.12) rotate(-4deg)',
                      boxShadow: `0 0 20px rgba(124,58,237,0.45)`,
                    },
                    '& .icon-wrapper::before': {
                      animation: 'iconRipple1 1.2s ease-out infinite',
                    },
                    '& .icon-wrapper::after': {
                      animation: 'iconRipple2 1.2s ease-out 0.35s infinite',
                    },
                    '& .feature-glow': {
                      opacity: 1,
                    },
                    '& .card-heading': {
                      color: 'text.primary',
                    },
                    '& .violet-rule': {
                      width: '100%',
                    }
                  },
                  '@keyframes iconRipple1': {
                    '0%': { transform: 'scale(1)', opacity: 0.5 },
                    '100%': { transform: 'scale(1.55)', opacity: 0 },
                  },
                  '@keyframes iconRipple2': {
                    '0%': { transform: 'scale(1)', opacity: 0.4 },
                    '100%': { transform: 'scale(1.7)', opacity: 0 },
                  }
                }}
              >
                <Box
                  className="feature-glow"
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: `radial-gradient(ellipse at 0% 0%, rgba(124,58,237,0.13) 0%, transparent 60%)`,
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    pointerEvents: 'none',
                    zIndex: 0,
                  }}
                />

                <Box
                  className="icon-wrapper"
                  sx={{
                    width: 54,
                    height: 54,
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                    border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.18)' : 'rgba(255, 255, 255, 0.05)'}`,
                    color: (theme) => theme.palette.mode === 'light' ? 'primary.main' : 'rgba(255, 255, 255, 0.7)',
                    mb: 3,
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    zIndex: 1,
                    position: 'relative',
                    '&::before, &::after': {
                      content: '""',
                      position: 'absolute',
                      inset: -6,
                      borderRadius: '20px',
                      opacity: 0,
                      pointerEvents: 'none',
                    },
                    '&::before': {
                      border: '1.5px solid #a78bfa',
                    },
                    '&::after': {
                      border: '1.5px solid #7c3aed',
                    }
                  }}
                >
                  <Icon fontSize="medium" />
                </Box>

                <Box sx={{ zIndex: 1, position: 'relative', display: 'flex', flexDirection: 'column', flexGrow: 1, width: '100%' }}>
                  <Typography variant="h6" sx={{ color: ACCENT, fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', mb: 1 }}>
                    {item.title}
                  </Typography>

                  <Typography className="card-heading" variant="h5" sx={{ color: 'text.primary', fontWeight: 700, lineHeight: 1.3, mb: 1.5, fontSize: '1.35rem', transition: 'color 0.3s ease' }}>
                    {item.heading}
                  </Typography>

                  <Box
                    className="violet-rule"
                    sx={{
                      height: '1px',
                      width: '32px',
                      background: 'linear-gradient(to right, #7c3aed, transparent)',
                      mb: 2.5,
                      transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
                    }}
                  />

                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6, flexGrow: 1 }}>
                    {item.description}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default MissionVisionOverview;
