import React, { useState } from 'react';
import { Box, Container, Typography, Button, IconButton, Tooltip, SvgIcon } from '@mui/material';
import type { SvgIconProps } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Facebook as FacebookIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
} from '@mui/icons-material';
import aanseaaLogo from '../assets/aanseaa-logo.webp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import TalkToUsDialog from './TalkToUsDialog';

const XIcon = (props: SvgIconProps) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </SvgIcon>
);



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



  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        borderTop: '1px solid',
        borderColor: 'divider',
        position: 'relative',
        overflow: 'hidden',
        pt: isContactPage ? { xs: 3.5, md: 4 } : { xs: 3.5, md: 4.5 },
        pb: { xs: 2.5, md: 3 },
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
              py: { xs: 5, md: 6 },
              px: { xs: 3, md: 6 },
              borderRadius: '24px',
              border: '1px solid',
              borderColor: 'divider',
              background: (theme) => theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, rgba(193, 158, 90, 0.05) 0%, rgba(17, 17, 17, 0.9) 100%)'
                : 'linear-gradient(135deg, rgba(193, 158, 90, 0.03) 0%, rgba(255, 255, 255, 0.95) 100%)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              mb: { xs: 2.5, md: 3 },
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
                mb: 1.5,
                color: 'text.primary',
                position: 'relative',
                zIndex: 1,
                fontSize: { xs: '1.45rem', sm: '1.8rem', md: '2.2rem' },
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
                fontSize: '1rem',
                color: (theme) => theme.palette.mode === 'light' ? 'rgba(15, 23, 42, 0.75)' : 'rgba(255, 255, 255, 0.75)',
                maxWidth: 500,
                mx: 'auto',
                mb: 3,
                lineHeight: 1.6,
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
              size="medium"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 3.5,
                py: 1.2,
                borderRadius: 999,
                fontSize: '0.92rem',
                position: 'relative',
                zIndex: 1,
              }}
            >
              Talk to Us
            </Button>
          </Box>
        </Container>
      )}

      {/* Footer Content Wrapper */}
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateAreas: {
              xs: '"brand" "contact"',
              md: '"brand contact"',
            },
            gridTemplateColumns: {
              xs: '1fr',
              md: '1.3fr 2.7fr',
            },
            gap: { xs: 3, md: 0 },
          }}
        >
          {/* Column 1: Brand Info */}
          <Box
            sx={{
              gridArea: 'brand',
              pr: { md: 4.5 },
              pb: { xs: 2, md: 0 },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.8 }}>
              <Box
                component="img"
                src={aanseaaLogo}
                alt="Aanseaa Technologies"
                loading="lazy"
                sx={{
                  width: 140,
                  height: 'auto',
                  display: 'block',
                }}
              />
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                maxWidth: 420,
                lineHeight: 1.6,
                fontVariantLigatures: 'none',
                mb: 2.2,
                fontSize: '0.82rem',
              }}
            >
              We are seasoned tech experts dedicated to delivering optimal, innovative software solutions for your business.
            </Typography>

            {/* Social Icons Row */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
              {[
                { icon: <FacebookIcon sx={{ fontSize: 16 }} />, href: 'https://www.facebook.com/profile.php?id=61558237976865' },
                { icon: <XIcon sx={{ fontSize: 16 }} />, href: 'https://x.com/tech_aanseaa' },
                { icon: <LinkedInIcon sx={{ fontSize: 16 }} />, href: 'https://www.linkedin.com/company/aanseaa-technologies/posts/?feedView=all' },
                { icon: <InstagramIcon sx={{ fontSize: 16 }} />, href: 'https://www.instagram.com/tech_aanseaa/' },
              ].map((social, i) => (
                <IconButton
                  key={i}
                  component="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    p: 0.8,
                    color: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.54)' : 'rgba(255, 255, 255, 0.7)',
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.04)',
                    border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)'}`,
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      color: (theme) => theme.palette.mode === 'light' ? '#007CC4' : '#66B6E5',
                      backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.06)' : 'rgba(102, 182, 229, 0.08)',
                      borderColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.2)' : 'rgba(102, 182, 229, 0.2)',
                      transform: 'translateY(-2px)',
                      boxShadow: (theme) => theme.palette.mode === 'light'
                        ? '0 4px 10px rgba(0, 124, 196, 0.12)'
                        : '0 4px 10px rgba(102, 182, 229, 0.12)',
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Box>

          {/* Column 2: CIN & Copyright */}
          <Box
            sx={{
              gridArea: 'contact',
              justifySelf: { md: 'end' },
              alignSelf: 'center',
              pt: { xs: 2.2, md: 0 },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2.5,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: { xs: 'flex-start', md: 'flex-end' },
                  gap: 0.5,
                  textAlign: { xs: 'left', md: 'right' },
                  pr: { xs: 5, md: 0 },
                }}
              >
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                  CIN: U72900KA2022PTC156344
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                  Copyright © {new Date().getFullYear()} - Aanseaa Technologies Private Limited, All Rights Reserved.
                </Typography>
              </Box>

              <Tooltip title="Scroll to Top">
                <IconButton
                  onClick={scrollToTop}
                  aria-label="Scroll to top"
                  sx={{
                    width: 32,
                    height: 32,
                    p: 0,
                    position: { xs: 'absolute', md: 'static' },
                    right: { xs: '20px', sm: '24px', md: 'auto' },
                    bottom: { xs: '20px', sm: '24px', md: 'auto' },
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.08)' : 'rgba(102, 182, 229, 0.08)',
                    color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                    border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.2)' : 'rgba(102, 182, 229, 0.2)'}`,
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    '&:hover': {
                      backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                      color: '#FFFFFF',
                      transform: { xs: 'none', md: 'translateY(-3px)' },
                      boxShadow: (theme) => theme.palette.mode === 'light'
                        ? '0 6px 16px rgba(0, 124, 196, 0.25)'
                        : '0 6px 16px rgba(102, 182, 229, 0.25)',
                    },
                    '&:active': {
                      transform: 'translateY(0)',
                    }
                  }}
                >
                  <KeyboardArrowUpIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>
      </Container>
      <TalkToUsDialog open={isTalkToUsOpen} onClose={() => setIsTalkToUsOpen(false)} />
    </Box>
  );
};

export default Footer;
