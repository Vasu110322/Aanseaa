import React from 'react';
import { Box, Typography, Container, Accordion, AccordionSummary, AccordionDetails, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Grid } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircle';

const Careers: React.FC = () => {
  const openings = [
    { title: 'UI/UX Developer', exp: '5 Years', skills: 'HTML5, JavaScript, jQuery, and CSS' },
    { title: 'Senior C# Engineer with Cloud and Microservices Experience', exp: '5+ Years', skills: 'C#, Cloud, Microservices' },
    { title: 'Devops Engineer', exp: '4+ Years', skills: 'AWS, Docker, Kubernetes, CI/CD' }
  ];

  return (
    <Box sx={{ py: { xs: 12, md: 20 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 12 }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2, mb: 2, display: 'block' }}>
            CAREERS
          </Typography>
          <Typography variant="h2" sx={{ mb: 2 }}>
            We're Hiring
          </Typography>
          <Typography variant="subtitle1">
            JOIN OUR TEAM!
          </Typography>
        </Box>

        <Grid container spacing={8}>
          <Grid xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 4 }}>
              Current Openings
            </Typography>
            {openings.map((job, index) => (
              <Accordion 
                key={index} 
                sx={{ 
                  backgroundColor: 'background.paper', 
                  mb: 2, 
                  border: '1px solid', 
                  borderColor: 'divider',
                  '&:before': { display: 'none' } 
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />} sx={{ p: 2 }}>
                  <Typography variant="h6">{job.title}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3, pt: 0, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2, mb: 1 }}>
                    <strong>Key Skills:</strong> {job.skills}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    <strong>Experience:</strong> {job.exp}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 2, fontWeight: 600 }}>
                    Position Summary:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    We are looking for a strong developer to join our team...
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Grid>

          <Grid xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 4 }}>
              What we offer
            </Typography>
            <List spacing={4}>
              {[
                { title: 'Exciting Projects', desc: 'We focus on industries like High-Tech, communication, media, healthcare, retail and telecom.' },
                { title: 'Collaborative Environment', desc: 'You can expand your skills by collaborating with a diverse team of highly talented people in an open, laidback environment.' },
                { title: 'Work-Life Balance', desc: 'AANSEAA prioritizes work-life balance, which is why we offer flexible work schedules, opportunities to work from home.' },
                { title: 'Excellent Benefits', desc: 'We provide our employees with competitive salaries, family medical insurance, Periodic health awareness program.' }
              ].map((offer, index) => (
                <ListItem key={index} alignItems="flex-start" sx={{ px: 0, mb: 3 }}>
                  <ListItemIcon sx={{ mt: 0.5 }}>
                    <CheckCircleOutlineIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={<Typography variant="h6" sx={{ mb: 1 }}>{offer.title}</Typography>}
                    secondary={<Typography variant="body2" color="text.secondary">{offer.desc}</Typography>}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>
        </Grid>

        <Box sx={{ mt: 12, textAlign: 'center', p: 6, backgroundColor: 'background.paper', borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>JOIN US & BE A PART OF AANSEAA ROBUST AND GROWING TEAM</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            If you are interested in applying for a position at AANSEAA, please forward your resume to below mail id
          </Typography>
          <Typography variant="h4" color="primary">
            info@aansea.com
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Careers;
