import React from 'react';
import { Box, Typography, Container, TextField, Button, Stack } from '@mui/material';
import { Grid } from '@mui/material';
import { motion } from 'framer-motion';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const contactCards = [
  {
    icon: <LocationOnIcon sx={{ fontSize: 32, color: '#7C3AED' }} />,
    title: 'Location',
    content: (
      <>
        <Typography variant="subtitle2" sx={{ mb: 1, color: '#fff' }}>INDIA</Typography>
        <Typography variant="body2" sx={{ color: '#999999', mb: 2 }}>
          677, 1st floor, 27th Main 13th cross,<br />
          HSR Layout, 1 sector, Bangalore,<br />
          Karnataka - 560102, India
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 1, color: '#fff' }}>USA</Typography>
        <Typography variant="body2" sx={{ color: '#999999' }}>
          885 Gold Hill Rd<br />
          #3039 Fort Mill,<br />
          SC 29708, USA.
        </Typography>
      </>
    ),
  },
  {
    icon: <PhoneIcon sx={{ fontSize: 32, color: '#7C3AED' }} />,
    title: 'Make a Call',
    content: (
      <>
        <Typography variant="subtitle2" sx={{ mb: 1, color: '#fff' }}>INDIA</Typography>
        <Typography variant="body2" sx={{ color: '#999999', mb: 2 }}>
          +91 - 96004 74842<br />
          +91 - 97895 98428
        </Typography>
        <Typography variant="subtitle2" sx={{ mb: 1, color: '#fff' }}>USA</Typography>
        <Typography variant="body2" sx={{ color: '#999999' }}>
          +1(615)502-2132
        </Typography>
      </>
    ),
  },
  {
    icon: <EmailIcon sx={{ fontSize: 32, color: '#7C3AED' }} />,
    title: 'Send a mail',
    content: (
      <>
        <Typography variant="body2" sx={{ color: '#999999', mb: 1 }}>
          info@aansea.com
        </Typography>
        <Typography variant="body2" sx={{ color: '#999999' }}>
          careers@aansea.com
        </Typography>
      </>
    ),
  },
];

const ContactUs: React.FC = () => {
  return (
    <Box sx={{ py: { xs: 14, md: 22 }, backgroundColor: '#000000' }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          sx={{ textAlign: 'center', mb: 12 }}
        >
          <Typography
            component="span"
            sx={{
              display: 'inline-block', px: 2, py: 0.6, mb: 3,
              borderRadius: '999px',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              backgroundColor: 'rgba(124, 58, 237, 0.08)',
              color: '#7C3AED', fontSize: '0.78rem', fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase',
            }}
          >
            CONTACT
          </Typography>
          <Typography variant="h2" sx={{ mb: 2, fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
            Contact Us
          </Typography>
          <Typography sx={{ color: '#999999', fontSize: '1.15rem', maxWidth: 500, mx: 'auto' }}>
            We'd love to hear from you anytime
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: 4,
            mb: 12,
          }}
        >
          {contactCards.map((card, index) => (
            <Box key={index}>
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  backgroundColor: '#111111',
                  border: '1px solid rgba(255,255,255,0.05)',
                  height: '100%',
                  transition: 'all 0.4s ease',
                  '&:hover': {
                    borderColor: 'rgba(124, 58, 237, 0.3)',
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  },
                }}
              >
                <Box sx={{
                  width: 64, height: 64, borderRadius: '50%', display: 'grid', placeItems: 'center', mb: 3,
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  backgroundColor: 'rgba(124, 58, 237, 0.05)',
                }}>
                  {card.icon}
                </Box>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>{card.title}</Typography>
                {card.content}
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          sx={{
            p: { xs: 4, md: 8 },
            borderRadius: '24px',
            backgroundColor: '#111111',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search Here"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.08)' },
                  '&:hover fieldset': { borderColor: 'rgba(124, 58, 237, 0.3)' },
                  '&.Mui-focused fieldset': { borderColor: '#7C3AED' },
                },
              }}
            />
            <Button
              variant="contained"
              color="primary"
              sx={{ px: 6, minWidth: '150px', borderRadius: 999 }}
            >
              SEARCH NOW!
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactUs;
