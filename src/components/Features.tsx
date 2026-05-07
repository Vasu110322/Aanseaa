import React from 'react';
import { Box, Typography, Container, Card, CardContent } from '@mui/material';
import { keyframes } from '@mui/system';
import DeviceHubIcon from '@mui/icons-material/DeviceHub';
import CodeIcon from '@mui/icons-material/Code';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FeaturesProps {
  sectionTitle?: string;
  sectionSubtitle?: string;
  features?: FeatureItem[];
}

const defaultFeatures: FeatureItem[] = [
  {
    title: 'Digital Transformation',
    description:
      'As the world undergoes a digital shift, it becomes imperative to proactively advance and actively participate in this transformative revolution. Our team is prepared to Facilitate this digital transformation via software development and digital services.',
    icon: <AutoGraphIcon fontSize="medium" />,
  },
  {
    title: 'Bespoke Development',
    description:
      'Each organization possesses its distinct business style and uniqueness. To address the evolving requirements of your business, you require an application tailored to accommodate these highly specific needs, especially in situations where no off-the-shelf products are viable. Our team is prepared to elevate your business to new heights.',
    icon: <CodeIcon fontSize="medium" />,
  },
  {
    title: 'IoT',
    description:
      'The Internet of Things (IoT) has ascended the ranks, emerging as a highly potent technological solution in contemporary times. Invite our team of IoT experts to seamlessly integrate into your development process and begin generating prompt, tangible outcomes.',
    icon: <DeviceHubIcon fontSize="medium" />,
  },
  {
    title: 'Artificial Intelligence',
    description:
      'AI is here. And it is disrupting industries, communities and the world at large. For your business, it’s no longer a “nice to have” but an imperative that should be woven into the core fabric of your enterprise. To do this effectively requires a partner who goes beyond technology implementation.',
    icon: <SmartToyIcon fontSize="medium" />,
  },
  {
    title: 'Contracted Support',
    description:
      'We are committed to providing sustained support for your IT team over the long term, addressing everything from end-of-life legacy platforms, such as Microsoft Technologies, to classic technology. Count on us for ongoing assistance, support, and enhancement.',
    icon: <SupportAgentIcon fontSize="medium" />,
  },
  {
    title: 'Mobile Applications',
    description:
      'Embracing mobile technology can optimize your business operations, fostering increased focus and more engaging communication with customers, vendors, and employees. Our team is dedicated to ensuring the success of your mobile strategy.',
    icon: <PhoneIphoneIcon fontSize="medium" />,
  },
];

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Features: React.FC<FeaturesProps> = ({
  sectionTitle = 'Our Features',
  sectionSubtitle = 'Beyond Solutions AANSEAA delivers innovative digital services for startups and enterprises.',
  features = defaultFeatures,
}) => {
  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: 'background.default',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(900px 520px at 18% 28%, rgba(33,150,243,0.06), transparent 60%),
            radial-gradient(760px 520px at 82% 30%, rgba(156,39,176,0.06), transparent 60%),
            radial-gradient(900px 520px at 55% 88%, rgba(0,200,83,0.05), transparent 60%)
          `,
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box sx={{ textAlign: 'left', mb: { xs: 5, md: 7 } }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 2 }}>
            Capabilities
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1.5,
              fontWeight: 780,
              letterSpacing: '-0.02em',
              maxWidth: 860,
            }}
          >
            {sectionTitle}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1.5, color: 'text.secondary', lineHeight: 1.7, fontSize: '1.1rem', maxWidth: 860 }}>
            {sectionSubtitle}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {features.map((feature, idx) => (
            <Card
              key={feature.title}
              sx={{
                position: 'relative',
                borderRadius: 4,
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid',
                borderColor: 'divider',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                height: '100%',
                overflow: 'hidden',
                animation: `${fadeInUp} 600ms cubic-bezier(0.2, 0.8, 0.2, 1) both`,
                animationDelay: `${idx * 100}ms`,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  pointerEvents: 'none',
                },
                '&:hover': {
                  transform: 'translateY(-8px)',
                  borderColor: 'rgba(255,255,255,0.12)',
                  boxShadow: '0 22px 40px rgba(0,0,0,0.2)',
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  '&::before': {
                    opacity: 1,
                  },
                  '& .feature-icon-wrapper': {
                    background: 'linear-gradient(135deg, rgba(33,150,243,0.95), rgba(156,39,176,0.85))',
                    boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
                    '& svg': {
                      color: 'rgba(255,255,255,0.95)',
                    }
                  }
                },
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Box
                  className="feature-icon-wrapper"
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 3,
                    display: 'grid',
                    placeItems: 'center',
                    mb: 3,
                    background: 'rgba(255,255,255,0.05)',
                    color: 'text.secondary',
                    transition: 'all 0.3s ease',
                    '& svg': {
                      transition: 'color 0.3s ease',
                      color: 'inherit',
                    }
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography variant="h5" component="h3" sx={{ mb: 1.5, fontWeight: 760, letterSpacing: '-0.01em' }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Features;
