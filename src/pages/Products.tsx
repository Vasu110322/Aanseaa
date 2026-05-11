import React from 'react';
import { Box, Typography, Container, Card, CardContent } from '@mui/material';
import { Grid } from '@mui/material';
import { motion } from 'framer-motion';

const Products: React.FC = () => {
  const products = [
    'Healthcare', 'Rental Car App', 'ECommerce', 'Home Rental App',
    'Restaurant Order & Delivery', 'Grocery Order & Delivery', 'AI Doctor'
  ];

  return (
    <Box sx={{ py: { xs: 14, md: 22 }, backgroundColor: '#000000' }}>
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          sx={{ textAlign: 'center', mb: 10 }}
        >
          <Typography component="span" sx={{
            display: 'inline-block', px: 2, py: 0.6, mb: 3, borderRadius: '999px',
            border: '1px solid rgba(124,58,237,0.3)', backgroundColor: 'rgba(124,58,237,0.08)',
            color: '#7C3AED', fontSize: '0.78rem', fontWeight: 700,
            letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>SaaS Products</Typography>
          <Typography variant="h2" sx={{ fontWeight: 800, letterSpacing: '-0.03em', color: '#fff' }}>
            Software as a Service
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
            gap: 4,
          }}
        >
          {products.map((product, index) => (
            <Box key={index}>
              <Card sx={{
                height: '100%', borderRadius: '24px', backgroundColor: '#111',
                border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.4s ease',
                '&:hover': { transform: 'translateY(-12px)', borderColor: 'rgba(124,58,237,0.4)', boxShadow: '0 24px 48px rgba(0,0,0,0.6)' },
              }}>
                <Box sx={{
                  height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)',
                }}>
                  <Typography sx={{ color: '#666' }}>[ Image ]</Typography>
                </Box>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ textAlign: 'center', fontWeight: 600, color: '#fff' }}>{product}</Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Products;
