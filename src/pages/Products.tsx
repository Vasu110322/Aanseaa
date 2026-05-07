import React from 'react';
import { Box, Typography, Container, Card, CardMedia, CardContent } from '@mui/material';
import { Grid } from '@mui/material';

const Products: React.FC = () => {
  const products = [
    'Healthcare', 'Rental Car App', 'ECommerce', 'Home Rental App',
    'Restaurant Order & Delivery', 'Grocery Order & Delivery', 'AI Doctor'
  ];

  return (
    <Box sx={{ py: { xs: 12, md: 20 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 8, textAlign: 'center' }}>
          Software as a Service
        </Typography>
        
        <Grid container spacing={4}>
          {products.map((product, index) => (
            <Grid xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.main' } }}>
                <Box 
                  sx={{ 
                    height: '200px', 
                    backgroundColor: '#111', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    borderBottom: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  <Typography color="text.secondary">[ Image Placeholder ]</Typography>
                </Box>
                <CardContent>
                  <Typography variant="h6" sx={{ textAlign: 'center' }}>
                    {product}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Products;
