import React from 'react';
import { Box, Typography, Container, Accordion, AccordionSummary, AccordionDetails, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Grid } from '@mui/material';
import { motion } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircle';

const Careers: React.FC = () => {
  const openings = [
    { title: 'UI/UX Developer', exp: '5 Years', skills: 'HTML5, JavaScript, jQuery, and CSS' },
    { title: 'Senior C# Engineer with Cloud and Microservices Experience', exp: '5+ Years', skills: 'C#, Cloud, Microservices' },
    { title: 'Devops Engineer', exp: '4+ Years', skills: 'AWS, Docker, Kubernetes, CI/CD' }
  ];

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
            CAREERS
          </Typography>
          <Typography variant="h2" sx={{ mb: 2, fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
            We're Hiring
          </Typography>
          <Typography sx={{ color: '#999999', fontSize: '1.15rem' }}>
            JOIN OUR TEAM!
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 8,
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, color: '#fff' }}>
              Current Openings
            </Typography>
            {openings.map((job, index) => (
              <Accordion
                key={index}
                sx={{
                  backgroundColor: '#111111',
                  mb: 2,
                  borderRadius: '16px !important',
                  border: '1px solid rgba(255,255,255,0.05)',
                  '&:before': { display: 'none' },
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease',
                  '&:hover': { borderColor: 'rgba(124, 58, 237, 0.3)' },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#7C3AED' }} />} sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>{job.title}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3, pt: 0, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <Typography variant="body2" sx={{ color: '#999999', mt: 2, mb: 1 }}>
                    <strong style={{ color: '#fff' }}>Key Skills:</strong> {job.skills}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#999999', mb: 3 }}>
                    <strong style={{ color: '#fff' }}>Experience:</strong> {job.exp}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2, fontWeight: 600, color: '#fff' }}>
                    Position Summary:
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#999999' }}>
                    We are looking for a strong developer to join our team...
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

          <Box>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, color: '#fff' }}>
              What we offer
            </Typography>
            <List>
              {[
                { title: 'Exciting Projects', desc: 'We focus on industries like High-Tech, communication, media, healthcare, retail and telecom.' },
                { title: 'Collaborative Environment', desc: 'You can expand your skills by collaborating with a diverse team of highly talented people in an open, laidback environment.' },
                { title: 'Work-Life Balance', desc: 'AANSEAA prioritizes work-life balance, which is why we offer flexible work schedules, opportunities to work from home.' },
                { title: 'Excellent Benefits', desc: 'We provide our employees with competitive salaries, family medical insurance, Periodic health awareness program.' }
              ].map((offer, index) => (
                <ListItem key={index} alignItems="flex-start" sx={{ px: 0, mb: 3 }}>
                  <ListItemIcon sx={{ mt: 0.5 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#7C3AED' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={<Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: '#fff' }}>{offer.title}</Typography>}
                    secondary={<Typography variant="body2" sx={{ color: '#999999', lineHeight: 1.7 }}>{offer.desc}</Typography>}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>

        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          sx={{
            mt: 16,
            textAlign: 'center',
            p: { xs: 5, md: 8 },
            backgroundColor: '#111111',
            borderRadius: '24px',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box sx={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.08) 0%, transparent 70%)',
          }} />
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700, color: '#fff', position: 'relative', zIndex: 1 }}>
            JOIN US & BE A PART OF AANSEAA ROBUST AND GROWING TEAM
          </Typography>
          <Typography variant="body1" sx={{ color: '#999999', mb: 4, position: 'relative', zIndex: 1 }}>
            If you are interested in applying for a position at AANSEAA, please forward your resume to below mail id
          </Typography>
          <Typography variant="h4" sx={{ color: '#7C3AED', fontWeight: 700, position: 'relative', zIndex: 1 }}>
            info@aansea.com
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Careers;
