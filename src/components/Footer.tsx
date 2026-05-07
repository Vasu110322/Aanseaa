import React from 'react';
import { Box, Container, Typography, Divider, Link as MuiLink } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import aanseaaLogo from '../assets/aanseaa-logo.png';

const Footer: React.FC = () => {
  const usefulLinks = [
    { label: 'Home', path: '/' },
    { label: 'Who We are', path: '/about#who-we-are' },
    { label: 'Our Group Companies', path: '/about#our-group-companies' },
    { label: 'Products', path: '/products' },
    { label: 'Services', path: '/services' },
    { label: 'Careers', path: '/careers' },
    { label: 'Employee Login', path: '/employee-login' },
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
    <Box sx={{ py: { xs: 8, md: 10 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr 1fr' },
            gap: { xs: 3, md: 5 },
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box component="img" src={aanseaaLogo} alt="Aanseaa Technologies" sx={{ width: 170, height: 'auto' }} />
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 460, lineHeight: 1.8 }}>
              We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions
              for our clients. With a wealth of experience and innovative thinking, we position ourselves as the
              ideal partner for your software requirements.
            </Typography>

            <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 0.9 }}>
              <Typography variant="body2" color="text.secondary">
                +91 96004 74842
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +91 97895 98428
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +1(615)502-2132
              </Typography>
              <Typography variant="body2" color="text.secondary">
                info@aanseaa.com
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Useful Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {usefulLinks.map((l) => (
                <MuiLink
                  key={l.label}
                  component={RouterLink}
                  to={l.path}
                  underline="none"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: 'text.primary' },
                    width: 'fit-content',
                  }}
                >
                  {l.label}
                </MuiLink>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Our Services
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {ourServices.map((s) => (
                <MuiLink
                  key={s}
                  component={RouterLink}
                  to="/services"
                  underline="none"
                  sx={{
                    color: 'text.secondary',
                    '&:hover': { color: 'text.primary' },
                    width: 'fit-content',
                  }}
                >
                  {s}
                </MuiLink>
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: { xs: 4, md: 6 } }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 3, flexWrap: 'wrap' }}>
          <Typography variant="body2" color="text.secondary">
          Copyright © {new Date().getFullYear()} - Aanseaa Technologies Private Limited, All Rights Reserved.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            CIN: U72900KA2022PTC156344
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
