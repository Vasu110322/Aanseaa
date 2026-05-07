import React from 'react';
import { Box, Typography, Container, Card, CardContent } from '@mui/material';
import { Grid } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircle';

const AboutUs: React.FC = () => {
  return (
    <Box sx={{ py: { xs: 12, md: 20 } }}>
      <Container maxWidth="lg">
        {/* Section 1: Who We Are / Technology Solutions */}
        <Grid id="who-we-are" container spacing={8} alignItems="center" sx={{ mb: 16, scrollMarginTop: '80px' }}>
          <Grid xs={12} md={6}>
            <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2, mb: 2, display: 'block' }}>
              ABOUT COMPANY
            </Typography>
            <Typography variant="h2" sx={{ mb: 4 }}>
              We Provide Technology Solutions
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions for our clients. With a wealth of experience and innovative thinking, we position ourselves as the ideal partner for your software requirements.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Our approach is forward-looking, providing expert guidance and proven techniques to our customers. Central to our ethos is a commitment to continuous improvement and excellence.
            </Typography>
          </Grid>
          <Grid xs={12} md={6}>
            <Box 
              sx={{ 
                height: '400px', 
                borderRadius: '16px', 
                backgroundColor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              <Typography color="text.secondary">[ Image Placeholder ]</Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Section 2: Why Choose Us */}
        <Box sx={{ mb: 16 }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2, mb: 2, display: 'block', textAlign: 'center' }}>
            WHY CHOOSE US
          </Typography>
          <Typography variant="h3" sx={{ mb: 8, textAlign: 'center' }}>
            Reason for people choose us
          </Typography>
          <Grid container spacing={4}>
            {[
              {
                title: 'Global Experience',
                desc: 'A broad range of technological capabilities to provide solutions tailored to your company demands.',
                icon: <LanguageIcon fontSize="large" color="primary" />
              },
              {
                title: 'Value for Results',
                desc: 'Getting the most out of your business with the least amount of time, money, and effort.',
                icon: <TrendingUpIcon fontSize="large" color="primary" />
              },
              {
                title: 'High-Quality Results',
                desc: 'Enhancing the quality of everyday operations and management while lowering expenses.',
                icon: <CheckCircleOutlineIcon fontSize="large" color="primary" />
              }
            ].map((item, index) => (
              <Grid xs={12} md={4} key={index}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>{item.icon}</Box>
                    <Typography variant="h5" sx={{ mb: 2 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Section 3: Group of Companies */}
        <Box id="our-group-companies" sx={{ scrollMarginTop: '80px' }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2, mb: 2, display: 'block', textAlign: 'center' }}>
            OUR GROUP OF COMPANIES
          </Typography>
          <Grid container spacing={8} sx={{ mt: 2 }}>
            <Grid xs={12} md={6}>
              <Card sx={{ p: 4, backgroundColor: 'transparent', border: 'none' }}>
                <Typography variant="h4" sx={{ mb: 2 }}>SolarSys Innovation</Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  A bunch of technically enthusiastic, widely experience, logically focused group of professionals - that pretty much summarizes team SolarSys.
                </Typography>
              </Card>
            </Grid>
            <Grid xs={12} md={6}>
              <Card sx={{ p: 4, backgroundColor: 'transparent', border: 'none' }}>
                <Typography variant="h4" sx={{ mb: 2 }}>Microflix Solutions</Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  We are located in Akron, OH. 25+ years of experience in the IT industry and helping various industry client on their IT needs.
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUs;
