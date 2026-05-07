import React, { useEffect, useMemo, useState } from 'react';
import { Box, Typography, Container, List, ListItemButton, ListItemText } from '@mui/material';
import { Grid } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { servicesData } from '../data/services';

const Services: React.FC = () => {
  const location = useLocation();

  const serviceKeyFromQuery = useMemo(() => {
    return new URLSearchParams(location.search).get('service');
  }, [location.search]);

  const initialSelectedIndex = useMemo(() => {
    if (!serviceKeyFromQuery) return 0;
    const idx = servicesData.findIndex((s) => s.key === serviceKeyFromQuery);
    return idx >= 0 ? idx : 0;
  }, [serviceKeyFromQuery]);

  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);

  useEffect(() => {
    // Keeps selection in sync when navigated to from the Home page cards.
    setSelectedIndex(initialSelectedIndex);
  }, [initialSelectedIndex]);

  const activeService = servicesData[selectedIndex];

  return (
    <Box sx={{ py: { xs: 12, md: 20 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 8 }}>
          Services
        </Typography>

        <Grid container spacing={8}>
          <Grid xs={12} md={4}>
            <List component="nav" sx={{ borderRight: { md: '1px solid #262626' } }}>
              {servicesData.map((service, index) => (
                <ListItemButton
                  key={index}
                  selected={selectedIndex === index}
                  onClick={() => setSelectedIndex(index)}
                  sx={{
                    borderRadius: '8px',
                    mb: 1,
                    mr: { md: 2 },
                    '&.Mui-selected': {
                      backgroundColor: 'primary.main',
                      color: 'primary.contrastText',
                      '&:hover': {
                        backgroundColor: 'primary.main',
                      }
                    }
                  }}
                >
                  <ListItemText primary={service.title} />
                </ListItemButton>
              ))}
            </List>
          </Grid>
          
          <Grid xs={12} md={8}>
            <Typography variant="h3" sx={{ mb: 4 }}>
              {activeService.title}
            </Typography>
            <Box 
              sx={{ 
                width: '100%', 
                height: '300px', 
                background: `
                  radial-gradient(420px 220px at 20% 30%, ${activeService.accent.from}, transparent 60%),
                  radial-gradient(420px 220px at 80% 70%, ${activeService.accent.to}, transparent 55%),
                  linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))
                `,
                borderRadius: '16px',
                mb: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid',
                borderColor: 'divider'
              }}
            >
              <Typography color="text.secondary">[ Image Placeholder ]</Typography>
            </Box>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 0 }}>
              {activeService.description}
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 16 }}>
          <Typography variant="h3" sx={{ mb: 6, textAlign: 'center' }}>Technologies that we use</Typography>
          <Grid container spacing={4}>
            {[
              { title: 'Programming & Development Frameworks', desc: 'Modern development stacks include .NET 7/8, Java 21, Node.js, React, Angular.' },
              { title: 'Database & Backend Technologies', desc: 'SQL (PostgreSQL) and NoSQL (MongoDB, Redis) databases support structured and flexible data storage.' },
              { title: 'Cloud & DevOps Technologies', desc: 'Cloud platforms like AWS, Azure, and GCP lead the way with tools like Kubernetes.' },
              { title: 'Agile & Project Tools', desc: 'SCRUM, KANBAN, Jira, and Confluence streamline project management.' }
            ].map((tech, idx) => (
              <Grid xs={12} md={6} key={idx}>
                <Box sx={{ p: 4, backgroundColor: 'background.paper', borderRadius: '16px', border: '1px solid', borderColor: 'divider', height: '100%' }}>
                  <Typography variant="h6" sx={{ mb: 2 }}>{tech.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{tech.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Services;
