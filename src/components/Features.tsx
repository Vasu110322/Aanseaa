import React from 'react';
import { Box, Typography, Container, Card, Chip, Divider, Avatar } from '@mui/material';
import { motion, type Variants } from 'framer-motion';
import DeviceHubIcon from '@mui/icons-material/DeviceHub';
import CodeIcon from '@mui/icons-material/Code';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { eyebrowSx } from '../design';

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
      'As the world undergoes a digital shift, it becomes imperative to proactively advance and actively participate in this transformative revolution. Our team is prepared to Facilitate this digital transformation via software development and digital services.',
    icon: <AutoGraphIcon fontSize="medium" />,
    image: '/images/features/digital-transformation.webp',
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
      'Each organization possesses its distinct business style and uniqueness. To address the evolving requirements of your business, you require an application tailored to accommodate these highly specific needs, especially in situations where no off-the-shelf products are viable. Our team is prepared to elevate your business to new heights.',
    icon: <CodeIcon fontSize="medium" />,
    image: '/images/features/bespoke-development.webp',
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
      'The Internet of Things (IoT) has ascended the ranks, emerging as a highly potent technological solution in contemporary times. Invite our team of IoT experts to seamlessly integrate into your development process and begin generating prompt, tangible outcomes.',
    icon: <DeviceHubIcon fontSize="medium" />,
    image: '/images/features/iot.webp',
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
      'AI is here. And it is disrupting industries, communities and the world at large. For your business, it’s no longer a “nice to have” but an imperative that should be woven into the core fabric of your enterprise. To do this effectively requires a partner who goes beyond technology implementation.',
    icon: <SmartToyIcon fontSize="medium" />,
    image: '/images/features/ai.webp',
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
      'We are committed to providing sustained support for your IT team over the long term, addressing everything from end-of-life legacy platforms, such as Microsoft Technologies, to classic technology. Count on us for ongoing assistance, support, and enhancement.',
    icon: <SupportAgentIcon fontSize="medium" />,
    image: '/images/features/support.webp',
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
      'Embracing mobile technology can optimize your business operations, fostering increased focus and more engaging communication with customers, vendors, and employees. Our team is dedicated to ensuring the success of your mobile strategy.',
    icon: <PhoneIphoneIcon fontSize="medium" />,
    image: '/images/features/mobile-apps.webp',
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
            radial-gradient(800px 600px at 20% 30%, rgba(0, 124, 196, 0.08), transparent 70%),
            radial-gradient(800px 600px at 80% 80%, rgba(0, 124, 196, 0.06), transparent 70%)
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
                sx={{ height: 350, position: 'relative', cursor: 'pointer' }}
              >
                <Card
                  sx={{
                    position: 'relative',
                    borderRadius: '16px',
                    backgroundColor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    height: 350,
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                    '&:hover': {
                      borderColor: themeColors.hoverBorder,
                      boxShadow: `0 24px 48px ${themeColors.bgGlow}`,
                    },
                  }}
                >
                  {/* Default State: Image Visible */}
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      zIndex: 1,
                      opacity: isHovered ? 0 : 1,
                      transition: 'opacity 0.4s ease',
                    }}
                  >
                    {/* Full-bleed cover image */}
                    <Box
                      component="img"
                      src={feature.image}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.65)',
                      }}
                    />

                    {/* Color Overlay on Image based on Feature Theme */}
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: themeColors.primary,
                        opacity: 0.18,
                        mixBlendMode: 'color',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Small circular icon badge top-left */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        backgroundColor: themeColors.bgLight,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: themeColors.accent,
                        border: `1px solid ${themeColors.borderColor}`,
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {feature.icon}
                    </Box>

                    {/* Gradient title overlay pinned to bottom */}
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: 3,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                          {feature.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                          {feature.subtitle || 'Service'}
                        </Typography>
                      </Box>

                    </Box>
                  </Box>

                  {/* Hover State: Content Panel */}
                  <Box
                    component={motion.div}
                    animate={{
                      y: isHovered ? 0 : '100%',
                      opacity: isHovered ? 1 : 0
                    }}
                    transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'background.paper',
                      zIndex: 2,
                      padding: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    {/* Header Row */}
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <Avatar
                          sx={{
                            width: 38,
                            height: 38,
                            borderRadius: '9px',
                            backgroundColor: themeColors.bgLight,
                            color: themeColors.accent,
                            mr: 1.5,
                          }}
                        >
                          {feature.icon}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
                            {feature.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
                            {feature.subtitle || 'Service'}
                          </Typography>
                        </Box>
                      </Box>
                      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.05)' }} />
                    </Box>

                    {/* Description Paragraph */}
                    <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: '14px',
                          lineHeight: 1.75,
                          color: 'text.secondary',
                          display: '-webkit-box',
                          WebkitLineClamp: 8,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>

                    {/* Tech Chips Row + Accent Line */}
                    <Box sx={{ mt: 2, flexShrink: 0 }}>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                        {(feature.tags || ['Service', 'Solutions']).map((tag, idx) => (
                          <Chip
                            key={idx}
                            label={tag}
                            size="small"
                            sx={{
                              backgroundColor: themeColors.bgLight,
                              color: themeColors.accent,
                              fontSize: '10px',
                              height: '20px',
                              fontWeight: 500,
                            }}
                          />
                        ))}
                      </Box>

                      {/* Bottom accent line */}
                      <Box
                        sx={{
                          height: 2,
                          borderRadius: '2px',
                          background: themeColors.primary,
                          width: '100%',
                          flexShrink: 0,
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
