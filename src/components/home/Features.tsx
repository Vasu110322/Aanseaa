import React from 'react';
import { Box, Typography, Container, Card } from '@mui/material';
import { motion, type Variants } from 'framer-motion';
import DeviceHubIcon from '@mui/icons-material/DeviceHub';
import CodeIcon from '@mui/icons-material/Code';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { eyebrowSx } from '../../design';

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  subtitle?: string;
  badge?: string;
  tags?: string[];
  colorTheme?: {
    primary: string;
    accent: string;
    bgLight: string;
    bgGlow: string;
    borderColor: string;
    hoverBorder: string;
  };
}

export interface FeaturesProps {
  sectionTitle?: string;
  sectionSubtitle?: string;
  features?: FeatureItem[];
}

const defaultFeatures: FeatureItem[] = [
  {
    title: 'Digital Transformation',
    subtitle: 'Business Evolution',
    description:
      'As businesses embrace digital transformation, we deliver innovative software and digital solutions that drive efficiency, agility, and sustainable growth.',
    icon: <AutoGraphIcon fontSize="medium" />,
    image: '/images/features/digital-transformation.webp?v=7',
    badge: 'Trending',
    tags: ['Cloud', 'Strategy', 'DevOps'],
    colorTheme: {
      primary: '#10B981',
      accent: '#34D399',
      bgLight: 'rgba(16, 185, 129, 0.15)',
      bgGlow: 'rgba(16, 185, 129, 0.08)',
      borderColor: 'rgba(16, 185, 129, 0.25)',
      hoverBorder: 'rgba(16, 185, 129, 0.45)',
    }
  },
  {
    title: 'Bespoke Development',
    subtitle: 'Tailored Solutions',
    description:
      'Custom software built to match your unique business requirements, helping you improve efficiency and achieve sustainable growth.',
    icon: <CodeIcon fontSize="medium" />,
    image: '/images/features/bespoke-development.webp?v=2',
    badge: 'Popular',
    tags: ['React', 'Node.js', 'Custom'],
    colorTheme: {
      primary: '#3B82F6',
      accent: '#60A5FA',
      bgLight: 'rgba(59, 130, 246, 0.15)',
      bgGlow: 'rgba(59, 130, 246, 0.08)',
      borderColor: 'rgba(59, 130, 246, 0.25)',
      hoverBorder: 'rgba(59, 130, 246, 0.45)',
    }
  },
  {
    title: 'IoT',
    subtitle: 'Connected Devices',
    description:
      'Empower your business with innovative IoT solutions that enhance connectivity, automate processes, and improve operational performance',
    icon: <DeviceHubIcon fontSize="medium" />,
    image: '/images/features/iot.webp?v=2',
    badge: 'Advanced',
    tags: ['Smart Hardware', 'Real-time', 'Sensors'],
    colorTheme: {
      primary: '#06B6D4',
      accent: '#22D3EE',
      bgLight: 'rgba(6, 182, 212, 0.15)',
      bgGlow: 'rgba(6, 182, 212, 0.08)',
      borderColor: 'rgba(6, 182, 212, 0.25)',
      hoverBorder: 'rgba(6, 182, 212, 0.45)',
    }
  },
  {
    title: 'Artificial Intelligence',
    subtitle: 'Smart Automation',
    description:
      'Build trusted AI solutions that automate workflows, enhance decision-making, and enable secure, responsible AI adoption across your enterprise.',
    icon: <SmartToyIcon fontSize="medium" />,
    image: '/images/features/ai.webp?v=6',
    badge: 'Hot',
    tags: ['ML', 'NLP', 'Data Science'],
    colorTheme: {
      primary: '#8B5CF6',
      accent: '#A78BFA',
      bgLight: 'rgba(139, 92, 246, 0.15)',
      bgGlow: 'rgba(139, 92, 246, 0.08)',
      borderColor: 'rgba(139, 92, 246, 0.25)',
      hoverBorder: 'rgba(139, 92, 246, 0.45)',
    }
  },
  {
    title: 'Contracted Support',
    subtitle: 'Long-term Partnership',
    description:
      'Benefit from dedicated support services that maintain, optimize, and enhance your applications, infrastructure, and business-critical systems.',
    icon: <SupportAgentIcon fontSize="medium" />,
    image: '/images/features/support.webp?v=2',
    badge: 'Reliable',
    tags: ['24/7 Support', 'Legacy', 'Maintenance'],
    colorTheme: {
      primary: '#F59E0B',
      accent: '#FBBF24',
      bgLight: 'rgba(245, 158, 11, 0.15)',
      bgGlow: 'rgba(245, 158, 11, 0.08)',
      borderColor: 'rgba(245, 158, 11, 0.25)',
      hoverBorder: 'rgba(245, 158, 11, 0.45)',
    }
  },
  {
    title: 'Mobile Applications',
    subtitle: 'iOS & Android',
    description:
      'Transform ideas into powerful mobile applications designed to improve user experiences and accelerate business growth.',
    icon: <PhoneIphoneIcon fontSize="medium" />,
    image: '/images/features/mobile-apps.webp?v=2',
    badge: 'Success',
    tags: ['iOS', 'Android', 'Flutter'],
    colorTheme: {
      primary: '#F43F5E',
      accent: '#FB7185',
      bgLight: 'rgba(244, 63, 94, 0.15)',
      bgGlow: 'rgba(244, 63, 94, 0.08)',
      borderColor: 'rgba(244, 63, 94, 0.25)',
      hoverBorder: 'rgba(244, 63, 94, 0.45)',
    }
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
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <Box
      sx={{
        py: { xs: 4, md: 6 },
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(800px 600px at 20% 30%, rgba(193, 158, 90, 0.04), transparent 70%),
            radial-gradient(800px 600px at 80% 80%, rgba(193, 158, 90, 0.03), transparent 70%)
          `,
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Box sx={{ textAlign: 'left', mb: { xs: 3, md: 4 } }}>
          <Typography
            component="span"
            sx={eyebrowSx}
          >
            Capabilities
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              maxWidth: 860,
              pb: 0.5,
              fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.25rem', lg: '2.5rem' },
              color: 'text.primary',
            }}
          >
            {sectionTitle === 'Our Capabilities' ? (
              <>
                Our{' '}
                <Box
                  component="span"
                  sx={{
                    display: 'inline',
                    background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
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
          {features.map((feature, idx) => {
            const isHovered = hoveredIndex === idx;
            const defaultTheme = {
              primary: '#007CC4',
              accent: '#66B6E5',
              bgLight: 'rgba(0, 124, 196, 0.15)',
              bgGlow: 'rgba(0, 124, 196, 0.08)',
              borderColor: 'rgba(0, 124, 196, 0.25)',
              hoverBorder: 'rgba(0, 124, 196, 0.35)',
            };
            const themeColors = feature.colorTheme || defaultTheme;

            return (
              <Box
                component={motion.div}
                variants={cardVariants}
                key={feature.title}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                sx={{ height: 300, position: 'relative', cursor: 'pointer' }}
              >
                <Card
                  sx={{
                    position: 'relative',
                    borderRadius: '16px',
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.45)' : 'rgba(17, 17, 17, 0.4)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    border: '1px solid',
                    borderColor: 'divider',
                    height: 300,
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                    '&:hover': {
                      borderColor: themeColors.hoverBorder,
                      boxShadow: `0 24px 48px ${themeColors.bgGlow}`,
                    },
                  }}
                >
                  {/* Clean Corporate Developer Card Structure */}
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      backgroundColor: 'transparent',
                      transition: 'all 0.4s ease',
                    }}
                  >
                    {/* Glowing radial gradient backdrop on hover */}
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: `radial-gradient(350px circle at 50% 50%, ${themeColors.bgGlow} 0%, transparent 80%)`,
                        opacity: isHovered ? 0.15 : 0,
                        transition: 'opacity 0.4s ease',
                        pointerEvents: 'none',
                        zIndex: 0,
                      }}
                    />

                    {/* Top Row: Icon & Category */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 1, width: '100%' }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '12px',
                          backgroundColor: themeColors.bgLight,
                          color: themeColors.accent,
                          border: `1px solid ${themeColors.borderColor}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                          transform: isHovered ? 'scale(1.08) translateY(-2px)' : 'none',
                          boxShadow: isHovered ? `0 8px 24px ${themeColors.bgGlow}` : 'none',
                          '& svg': { fontSize: 24 },
                        }}
                      >
                        {feature.icon}
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: themeColors.accent,
                          fontWeight: 750,
                          fontSize: '0.7rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {feature.subtitle || 'Service'}
                      </Typography>
                    </Box>

                    {/* Middle Section: Title & Description */}
                    <Box sx={{ mt: 3, mb: 'auto', textAlign: 'left', zIndex: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'text.primary',
                          fontWeight: 800,
                          fontSize: '1.25rem',
                          lineHeight: 1.25,
                          mb: 1,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontSize: '0.85rem',
                          lineHeight: 1.5,
                          display: '-webkit-box',
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>

                    {/* Bottom Section: Clean Chips & Accent Line */}
                    <Box sx={{ mt: 2, zIndex: 1 }}>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                        {(feature.tags || []).map((t, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              px: 1.5,
                              borderRadius: '6px',
                              backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                              border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.05)'}`,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              height: 24,
                              boxSizing: 'border-box',
                            }}
                          >
                            <Typography
                              variant="caption"
                              sx={{
                                fontSize: '10px',
                                fontWeight: 650,
                                color: 'text.secondary',
                                lineHeight: 1,
                              }}
                            >
                              {t}
                            </Typography>
                          </Box>
                        ))}
                      </Box>

                      {/* Bottom accent border line */}
                      <Box
                        sx={{
                          height: 2,
                          borderRadius: '2px',
                          background: themeColors.primary,
                          width: isHovered ? '100%' : '20%',
                          transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                    </Box>
                  </Box>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default Features;
