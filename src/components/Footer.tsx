import React, { useState } from 'react';
import { Box, Container, Typography, Divider, Link as MuiLink, Button, IconButton, Tooltip } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import aanseaaLogo from '../assets/aanseaa-logo.webp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import TalkToUsDialog from './TalkToUsDialog';

const Footer: React.FC = () => {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  const [isTalkToUsOpen, setIsTalkToUsOpen] = useState(false);

  const scrollToTop = () => {
    const container = document.getElementById('scroll-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const usefulLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Services', path: '/services' },
    { label: 'Careers', path: '/careers' },
    { label: 'Employee Login', path: 'https://payroll.razorpay.com/login?redirect=%2Fdashboard' },
    { label: 'Contact Us', path: '/contact' },
  ];

  const ourServices = [
    'Custom Application Development',
    'Mobile & Web Application Development',
    'Managed Services',
    'Data Services',
    'IoT Development Services',
    'DevOps and Cloud Services',
    'Staff Augmentation',
  ];

  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        borderTop: '1px solid',
        borderColor: 'divider',
        position: 'relative',
        overflow: 'hidden',
        pt: isContactPage ? { xs: 4, md: 5 } : { xs: 3, md: 4 },
      }}
    >
      {/* CTA Banner */}
      {!isContactPage && (
        <Container maxWidth="lg">
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            sx={{
              py: { xs: 6, md: 8 },
              px: { xs: 4, md: 8 },
              borderRadius: '32px',
              border: '1px solid',
              borderColor: 'divider',
              background: (theme) => theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, rgba(193, 158, 90, 0.05) 0%, rgba(17, 17, 17, 0.9) 100%)'
                : 'linear-gradient(135deg, rgba(193, 158, 90, 0.03) 0%, rgba(255, 255, 255, 0.95) 100%)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              mb: { xs: 5, md: 6 },
            }}
          >
            {/* Decorative glow */}
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80%',
                height: '80%',
                background: 'radial-gradient(ellipse at center, rgba(193, 158, 90, 0.05) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.03em',
                mb: 2,
                color: 'text.primary',
                position: 'relative',
                zIndex: 1,
                fontSize: { xs: '1.6rem', sm: '2.0rem', md: '2.5rem' },
              }}
            >
              Let's Build Something{' '}
              <Box
                component="span"
                sx={{
                  fontFamily: 'inherit',
                  background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '200%',
                  animation: 'shimmer 5s ease infinite',
                  display: 'inline-block',
                  '@keyframes shimmer': {
                    '0%': { backgroundPosition: '0%' },
                    '100%': { backgroundPosition: '200%' },
                  },
                }}
              >
                Amazing
              </Box>
            </Typography>
            <Typography
              sx={{
                fontSize: '1.15rem',
                color: (theme) => theme.palette.mode === 'light' ? 'rgba(15, 23, 42, 0.75)' : 'rgba(255, 255, 255, 0.75)',
                maxWidth: 540,
                mx: 'auto',
                mb: 4,
                lineHeight: 1.7,
                position: 'relative',
                zIndex: 1,
              }}
            >
              Ready to transform your business with cutting-edge technology? Get in touch with our team.
            </Typography>
            <Button
              onClick={() => setIsTalkToUsOpen(true)}
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 999,
                fontSize: '1rem',
                position: 'relative',
                zIndex: 1,
              }}
            >
              Talk to Us
            </Button>
          </Box>
        </Container>
      )}

      {/* Footer Content */}
      <Container maxWidth="lg" sx={{ pb: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr 1fr' },
            gap: { xs: 5, md: 6 },
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                component="img"
                src={aanseaaLogo}
                alt="Aanseaa Technologies"
                loading="lazy"
                sx={{
                  width: 170,
                  height: 'auto',
                }}
              />
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                maxWidth: 420,
                lineHeight: 1.8,
                fontVariantLigatures: 'none',
              }}
            >
              We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions
              for our clients. With a wealth of experience and innovative thinking, we position ourselves as the
              ideal partner for your software requirements.
            </Typography>

            <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                +91 96004 74842
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                +91 97895 98428
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                +1(615)502-2132
              </Typography>
              <Typography variant="body2" sx={{ color: '#007CC4', fontWeight: 600 }}>
                info@aanseaa.com
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2, fontSize: '1.1rem', color: 'text.primary' }}>
              Useful Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {usefulLinks.map((l) => {
                const isExternal = /^https?:\/\//i.test(l.path);
                return (
                  <MuiLink
                    key={l.label}
                    {...(isExternal
                      ? { href: l.path, target: '_blank', rel: 'noopener noreferrer' }
                      : { component: RouterLink, to: l.path })}
                    underline="none"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.9rem',
                      transition: 'color 0.3s ease, transform 0.3s ease',
                      '&:hover': { color: '#007CC4', transform: 'translateX(4px)' },
                      width: 'fit-content',
                      display: 'inline-block',
                    }}
                  >
                    {l.label}
                  </MuiLink>
                );
              })}
            </Box>
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, mb: 2, fontSize: '1.1rem', color: 'text.primary' }}>
              Our Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {ourServices.map((s) => (
                <MuiLink
                  key={s}
                  component={RouterLink}
                  to="/services"
                  underline="none"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.9rem',
                    transition: 'color 0.3s ease, transform 0.3s ease',
                    '&:hover': { color: '#007CC4', transform: 'translateX(4px)' },
                    width: 'fit-content',
                    display: 'inline-block',
                  }}
                >
                  {s}
                </MuiLink>
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: { xs: 3, md: 4 }, borderColor: 'divider' }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
            Copyright © {new Date().getFullYear()} - Aanseaa Technologies Private Limited, All Rights Reserved.
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              width: { xs: '100%', sm: 'auto' },
              justifyContent: 'space-between'
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
              CIN: U72900KA2022PTC156344
            </Typography>
            <Tooltip title="Scroll to Top">
              <IconButton
                onClick={scrollToTop}
                aria-label="Scroll to top"
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.08)' : 'rgba(102, 182, 229, 0.08)',
                  color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                  border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.2)' : 'rgba(102, 182, 229, 0.2)'}`,
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  '&:hover': {
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                    color: '#FFFFFF',
                    transform: 'translateY(-3px)',
                    boxShadow: (theme) => theme.palette.mode === 'light'
                      ? '0 6px 16px rgba(0, 124, 196, 0.25)'
                      : '0 6px 16px rgba(102, 182, 229, 0.25)',
                  },
                  '&:active': {
                    transform: 'translateY(0)',
                  }
                }}
              >
                <KeyboardArrowUpIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Container>
      <TalkToUsDialog open={isTalkToUsOpen} onClose={() => setIsTalkToUsOpen(false)} />
    </Box>
  );
};

export default Footer;
