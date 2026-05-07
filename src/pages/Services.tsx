import React, { useState } from 'react';
import { Box, Typography, Container, List, ListItemButton, ListItemText } from '@mui/material';
import { Grid } from '@mui/material';

const servicesList = [
  'Custom Application Development',
  'Mobile & Web Application Development',
  'Managed Services',
  'Data Services',
  'IoT Development Services',
  'Intelligent Automation & AI Services',
  'Digital Marketing Solutions',
  'Cyber Security Services',
  'UI/UX Design Services',
  'QA & Automation Services',
  'DevOps and Cloud Services',
  'Staff Augmentation'
];

const Services: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <Box sx={{ py: { xs: 12, md: 20 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 8 }}>
          Services
        </Typography>

        <Grid container spacing={8}>
          <Grid xs={12} md={4}>
            <List component="nav" sx={{ borderRight: { md: '1px solid #262626' } }}>
              {servicesList.map((service, index) => (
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
                  <ListItemText primary={service} primaryTypographyProps={{ fontWeight: selectedIndex === index ? 600 : 400 }} />
                </ListItemButton>
              ))}
            </List>
          </Grid>
          
          <Grid xs={12} md={8}>
            <Typography variant="h3" sx={{ mb: 4 }}>
              {servicesList[selectedIndex]}
            </Typography>
            <Box 
              sx={{ 
                width: '100%', 
                height: '300px', 
                backgroundColor: '#111', 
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
            <Typography variant="body1" color="text.secondary" paragraph>
              Bringing a product to market is a key strategy for enhancing profits and extending a brand's reach for clients and businesses alike. Nevertheless, navigating the intricate process of transforming an idea into a viable, marketable product can be challenging.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Our role is to assist businesses in this transformative journey, seamlessly transitioning ideas into marketable products. We provide comprehensive application development services, encompassing planning, design, and ongoing application management throughout the entire lifecycle.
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
