import React from 'react';
import { Box, Typography, Container, TextField, Button, Stack } from '@mui/material';
import { Grid } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const ContactUs: React.FC = () => {
  return (
    <Box sx={{ py: { xs: 12, md: 20 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 4, textAlign: 'center' }}>
          Contact Us
        </Typography>
        <Typography variant="h4" color="text.secondary" sx={{ mb: 12, textAlign: 'center', fontWeight: 400 }}>
          We'd love to hear from you anytime
        </Typography>

        <Grid container spacing={8} sx={{ mb: 16 }}>
          <Grid xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <LocationOnIcon color="primary" fontSize="large" sx={{ mr: 2, mt: 0.5 }} />
              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>Location</Typography>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>INDIA</Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  677, 1st floor, 27th Main 13th cross,<br />
                  HSR Layout, 1 sector, Bangalore,<br />
                  Karnataka - 560102, India
                </Typography>
                <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>USA</Typography>
                <Typography variant="body2" color="text.secondary">
                  885 Gold Hill Rd<br />
                  #3039 Fort Mill,<br />
                  SC 29708, USA.
                </Typography>
              </Box>
            </Box>
          </Grid>
          
          <Grid xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <PhoneIcon color="primary" fontSize="large" sx={{ mr: 2, mt: 0.5 }} />
              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>Make a Call</Typography>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>INDIA</Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  +91 - 96004 74842<br />
                  +91 - 97895 98428
                </Typography>
                <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>USA</Typography>
                <Typography variant="body2" color="text.secondary">
                  +1(615)502-2132
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
              <EmailIcon color="primary" fontSize="large" sx={{ mr: 2, mt: 0.5 }} />
              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>Send a mail</Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  info@aansea.com
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  careers@aansea.com
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ backgroundColor: 'background.paper', p: { xs: 4, md: 8 }, borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField 
              fullWidth 
              variant="outlined" 
              placeholder="Search Here" 
              sx={{ 
                backgroundColor: '#111',
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#333' },
                  '&:hover fieldset': { borderColor: '#555' },
                }
              }} 
            />
            <Button variant="contained" color="primary" sx={{ px: 6, minWidth: '150px' }}>
              SEARCH NOW!
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactUs;
