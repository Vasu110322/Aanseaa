import React from 'react';
import { Box, Typography, Container, Card, CardContent } from '@mui/material';
import { Grid } from '@mui/material';
import { motion } from 'framer-motion';
import LanguageIcon from '@mui/icons-material/Language';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircle';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 70, damping: 20 } },
};

const AboutUs: React.FC = () => {
  return (
    <Box sx={{ py: { xs: 14, md: 22 }, backgroundColor: '#000000' }}>
      <Container maxWidth="lg">
        {/* Section 1: Who We Are / Technology Solutions */}
        <Box
          id="who-we-are"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 8,
            alignItems: 'center',
            mb: 20,
            scrollMarginTop: '80px',
          }}
        >
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <Typography
              component="span"
              sx={{
                display: 'inline-block',
                px: 2, py: 0.6, mb: 3,
                borderRadius: '999px',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                color: '#7C3AED',
                fontSize: '0.78rem', fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase',
              }}
            >
              ABOUT COMPANY
            </Typography>
            <Typography variant="h2" sx={{ mt: 1.5, mb: 4, fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
              We Provide Technology Solutions
            </Typography>
            <Typography variant="body1" sx={{ color: '#999999', lineHeight: 1.8, mb: 2 }}>
              We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions for our clients. With a wealth of experience and innovative thinking, we position ourselves as the ideal partner for your software requirements.
            </Typography>
            <Typography variant="body1" sx={{ color: '#999999', lineHeight: 1.8 }}>
              Our approach is forward-looking, providing expert guidance and proven techniques to our customers. Central to our ethos is a commitment to continuous improvement and excellence.
            </Typography>
          </Box>
          <Box
            component={motion.div}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            sx={{
              height: '400px',
              borderRadius: '24px',
              backgroundColor: '#111111',
              border: '1px solid rgba(124, 58, 237, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, #111111 100%)',
            }}
          >
            <Typography sx={{ color: '#999999' }}>[ Image Placeholder ]</Typography>
          </Box>
        </Box>

        {/* Section 2: Why Choose Us */}
        <Box sx={{ mb: 20 }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            sx={{ textAlign: 'center', mb: 10 }}
          >
            <Typography
              component="span"
              sx={{
                display: 'inline-block',
                px: 2, py: 0.6, mb: 3,
                borderRadius: '999px',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                color: '#7C3AED',
                fontSize: '0.78rem', fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase',
              }}
            >
              WHY CHOOSE US
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
              Reason for people choose us
            </Typography>
          </Box>
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
                gap: 4,
              }}
            >
              {[
                {
                  title: 'Global Experience',
                  desc: 'A broad range of technological capabilities to provide solutions tailored to your company demands.',
                  icon: <LanguageIcon sx={{ fontSize: 36, color: '#7C3AED' }} />
                },
                {
                  title: 'Value for Results',
                  desc: 'Getting the most out of your business with the least amount of time, money, and effort.',
                  icon: <TrendingUpIcon sx={{ fontSize: 36, color: '#7C3AED' }} />
                },
                {
                  title: 'High-Quality Results',
                  desc: 'Enhancing the quality of everyday operations and management while lowering expenses.',
                  icon: <CheckCircleOutlineIcon sx={{ fontSize: 36, color: '#7C3AED' }} />
                }
              ].map((item, index) => (
                <Box key={index} component={motion.div} variants={itemVariants}>
                  <Card sx={{
                    height: '100%',
                    borderRadius: '24px',
                    backgroundColor: '#111111',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                    '&:hover': {
                      transform: 'translateY(-12px)',
                      borderColor: 'rgba(124, 58, 237, 0.4)',
                      boxShadow: '0 24px 48px rgba(0,0,0,0.6)',
                    },
                  }}>
                    <CardContent sx={{ p: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                      <Box sx={{
                        mb: 3,
                        width: 72, height: 72,
                        borderRadius: '50%',
                        display: 'grid', placeItems: 'center',
                        border: '1px solid rgba(124, 58, 237, 0.2)',
                        backgroundColor: 'rgba(124, 58, 237, 0.05)',
                      }}>
                        {item.icon}
                      </Box>
                      <Typography variant="h5" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>{item.title}</Typography>
                      <Typography variant="body2" sx={{ color: '#999999', lineHeight: 1.7 }}>{item.desc}</Typography>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Section 3: Group of Companies */}
        <Box id="our-group-companies" sx={{ scrollMarginTop: '80px' }}>
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            sx={{ textAlign: 'center', mb: 8 }}
          >
            <Typography
              component="span"
              sx={{
                display: 'inline-block',
                px: 2, py: 0.6, mb: 3,
                borderRadius: '999px',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                backgroundColor: 'rgba(124, 58, 237, 0.08)',
                color: '#7C3AED',
                fontSize: '0.78rem', fontWeight: 700,
                letterSpacing: '0.12em', textTransform: 'uppercase',
              }}
            >
              OUR GROUP OF COMPANIES
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 4,
            }}
          >
            <Card sx={{
              p: 5, borderRadius: '24px', backgroundColor: '#111111',
              border: '1px solid rgba(255,255,255,0.05)',
              transition: 'all 0.4s ease',
              '&:hover': { borderColor: 'rgba(124, 58, 237, 0.3)', transform: 'translateY(-8px)' },
            }}>
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>SolarSys Innovation</Typography>
              <Typography variant="body2" sx={{ color: '#999999', lineHeight: 1.7 }}>
                A bunch of technically enthusiastic, widely experience, logically focused group of professionals - that pretty much summarizes team SolarSys.
              </Typography>
            </Card>
            <Card sx={{
              p: 5, borderRadius: '24px', backgroundColor: '#111111',
              border: '1px solid rgba(255,255,255,0.05)',
              transition: 'all 0.4s ease',
              '&:hover': { borderColor: 'rgba(124, 58, 237, 0.3)', transform: 'translateY(-8px)' },
            }}>
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>Microflix Solutions</Typography>
              <Typography variant="body2" sx={{ color: '#999999', lineHeight: 1.7 }}>
                We are located in Akron, OH. 25+ years of experience in the IT industry and helping various industry client on their IT needs.
              </Typography>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUs;
