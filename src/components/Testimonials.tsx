import React from 'react';
import { Box, Typography, Container, Card, CardContent, Button } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

export interface TestimonialsProps {
  quote?: string;
  author?: string;
  company?: string;
}

const Testimonials: React.FC<TestimonialsProps> = ({
  quote =
    '"What truly sets Aanseaa apart is their ability to deliver practical solutions, not just technology. From strategy to execution, they stay focused on measurable business outcomes."',
  author = 'Client Leader',
  company = 'Enterprise Partner',
}) => {
  const categories = ['Retail', 'ECommerce', 'Healthcare', 'Banking'];
  const caseStudies = [
    {
      title: 'IBM InfoSphere DataStage and Hadoop',
      subtitle: 'Data Lake Case Studies',
    },
    {
      title: 'Cloud Computing',
      subtitle: 'Case Study',
    },
  ];

  const clientsText =
    'We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions for our clients. With a wealth of experience and innovative thinking, we position ourselves as the ideal partner for your software requirements. Embracing a collaborative spirit, we value and respect individual perspectives.';

  return (
    <Box sx={{ py: { xs: 10, md: 14 }, backgroundColor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Testimonials + Stats */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' }, gap: { xs: 2.5, md: 3 } }}>
          <Card
            sx={{
              backgroundColor: 'transparent',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <FormatQuoteIcon sx={{ color: 'primary.main' }} />
                <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: 2, color: 'text.secondary' }}>
                  What say our clients about our awesome service
                </Typography>
              </Box>

              <Typography
                variant="h3"
                component="p"
                sx={{
                  fontWeight: 400,
                  lineHeight: 1.45,
                  fontSize: { xs: '1.45rem', md: '2.1rem' },
                  mb: 3,
                }}
              >
                {quote}
              </Typography>

              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {author}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {company}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 1.5, alignContent: 'start' }}>
            {[
              { value: '50+', label: 'Projects Completed' },
              { value: '12', label: 'Industries Covered' },
              { value: '110', label: 'Expert' },
            ].map((s) => (
              <Card
                key={s.label}
                sx={{
                  backgroundColor: 'transparent',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  <Typography variant="h2" sx={{ fontWeight: 800, lineHeight: 1, mb: 1 }}>
                    {s.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {s.label}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Portfolio / Case Studies */}
        <Box sx={{ mt: { xs: 8, md: 10 } }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2, display: 'block', textAlign: 'center', mb: 1 }}>
            Target your customers with the right messages
          </Typography>
          <Typography variant="h2" sx={{ textAlign: 'center', fontWeight: 650, mb: 2 }}>
            Portfolio
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ textAlign: 'center', maxWidth: 720, mx: 'auto', mb: 6 }}>
            Explore industries we build for and solutions we deliver.
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Button
              variant="outlined"
              sx={{
                borderRadius: 999,
                borderColor: 'divider',
                color: 'text.secondary',
                '&:hover': { borderColor: 'primary.main', color: 'text.primary', backgroundColor: 'rgba(101, 216, 196, 0.05)' },
              }}
            >
              View All
            </Button>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2.2 }}>
            {categories.map((c) => (
              <Card
                key={c}
                sx={{
                  backgroundColor: 'transparent',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                  p: 1.5,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h4" sx={{ fontWeight: 750, mb: 1 }}>
                    {c}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Solutions for modern teams
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box sx={{ mt: 7 }}>
            <Typography variant="h3" sx={{ fontWeight: 650, mb: 2 }}>
              Case Study
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2.5 }}>
              {caseStudies.map((cs) => (
                <Card
                  key={cs.title}
                  sx={{
                    backgroundColor: 'transparent',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 3,
                  }}
                >
                  <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                    <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
                      {cs.subtitle}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 750, mt: 1.5, mb: 2 }}>
                      {cs.title}
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{
                        borderRadius: 999,
                        borderColor: 'divider',
                        color: 'text.secondary',
                        '&:hover': { borderColor: 'primary.main', color: 'text.primary', backgroundColor: 'rgba(101, 216, 196, 0.05)' },
                      }}
                    >
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Clients statement */}
        <Box sx={{ mt: { xs: 8, md: 10 } }}>
          <Typography variant="h2" sx={{ textAlign: 'center', fontWeight: 650, mb: 3 }}>
            Our Clients
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', maxWidth: 900, mx: 'auto', lineHeight: 1.8 }}>
            {clientsText}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;
