import React from 'react';
import { Box, Typography, Container, Card, CardContent } from '@mui/material';
import { motion, type Variants } from 'framer-motion';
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

// Framer motion variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 20,
    },
  },
};

const Features: React.FC<FeaturesProps> = ({
  sectionTitle = 'Our Capabilities',
  sectionSubtitle = 'Beyond Solutions AANSEAA delivers innovative digital services for startups and enterprises.',
  features = defaultFeatures,
}) => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 9 },
        backgroundColor: '#000000',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(800px 600px at 20% 30%, rgba(124, 58, 237, 0.08), transparent 70%),
            radial-gradient(800px 600px at 80% 80%, rgba(124, 58, 237, 0.06), transparent 70%)
          `,
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box sx={{ textAlign: 'left', mb: { xs: 3, md: 4 } }}>
          <Typography
            component="span"
            sx={{
              display: 'inline-block',
              px: 2,
              py: 0.6,
              mb: 2,
              borderRadius: '999px',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              backgroundColor: 'rgba(124, 58, 237, 0.08)',
              color: '#7C3AED',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Capabilities
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              maxWidth: 860,
              pb: 0.5,
              background: 'linear-gradient(120deg,#ffffff 40%,#c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {sectionTitle === 'Our Capabilities' ? (
              <>
                Our{' '}
                <Box
                  component="em"
                  sx={{
                    display: 'inline',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    background: 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200%',
                    animation: 'shimmer 5s ease infinite',
                    pr: '0.08em',
                    '@keyframes shimmer': {
                      '0%': { backgroundPosition: '0%' },
                      '100%': { backgroundPosition: '200%' },
                    },
                  }}
                >
                  Capabilities
                </Box>
              </>
            ) : sectionTitle}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1.5, color: 'text.secondary', lineHeight: 1.7, fontSize: '1.15rem', maxWidth: 860 }}>
            {sectionSubtitle}
          </Typography>
        </Box>

        <Box
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {features.map((feature, _idx) => (
            <Box component={motion.div} variants={cardVariants} key={feature.title}>
              <Card
                sx={{
                  position: 'relative',
                  borderRadius: '24px',
                  backgroundColor: '#111111',
                  border: '1px solid',
                  borderColor: 'rgba(255, 255, 255, 0.05)',
                  height: '100%',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                  '&:hover': {
                    transform: 'translateY(-12px)',
                    borderColor: 'rgba(124, 58, 237, 0.4)',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.6)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    '& .feature-icon-wrapper': {
                      background: 'rgba(124, 58, 237, 0.15)',
                      borderColor: 'rgba(124, 58, 237, 0.4)',
                      boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)',
                      color: '#fff',
                    }
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 2.8, md: 3.5 } }}>
                  <Box
                    className="feature-icon-wrapper"
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      mb: 2.5,
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#7C3AED',
                      transition: 'all 0.4s ease',
                      '& svg': {
                        transition: 'color 0.4s ease',
                      }
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h3" sx={{ mb: 1, fontWeight: 700, letterSpacing: '-0.01em', color: '#fff' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: '0.95rem' }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Features;
