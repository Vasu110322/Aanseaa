import React from 'react';
import { Box, Container, Typography, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// Icons
import CodeIcon from '@mui/icons-material/Code';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import BarChartIcon from '@mui/icons-material/BarChart';
import SecurityIcon from '@mui/icons-material/Security';
import PaletteIcon from '@mui/icons-material/Palette';
import GroupsIcon from '@mui/icons-material/Groups';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import { eyebrowSx } from '../../design';

// Unified Homepage Services Data mapping the mockup image
const homepageServices = [
  {
    title: 'AI & Automation',
    desc: 'Build intelligent systems that automate and accelerate business.',
    icon: PsychologyIcon,
    iconColor: '#007CC4',
    bgColor: 'rgba(0, 124, 196, 0.08)',
    key: 'intelligent-automation-ai-services'
  },
  {
    title: 'Web Development',
    desc: 'Scalable, secure and high-performance web applications.',
    icon: CodeIcon,
    iconColor: '#10B981',
    bgColor: 'rgba(16, 185, 129, 0.08)',
    key: 'application-development'
  },
  {
    title: 'Mobile App Development',
    desc: 'Custom mobile apps for iOS and Android that users love.',
    icon: SmartphoneIcon,
    iconColor: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.08)',
    key: 'mobile-web-development'
  },
  {
    title: 'Cloud & DevOps',
    desc: 'Modern cloud solutions and DevOps to ship faster and scale better.',
    icon: CloudQueueIcon,
    iconColor: '#2563EB',
    bgColor: 'rgba(37, 99, 235, 0.08)',
    key: 'devops-cloud-services'
  },
  {
    title: 'Data & Analytics',
    desc: 'Turn your data into insights and drive smarter decisions.',
    icon: BarChartIcon,
    iconColor: '#F97316',
    bgColor: 'rgba(249, 115, 22, 0.08)',
    key: 'data-services'
  },
  {
    title: 'Cybersecurity',
    desc: 'Protect your systems, data and customers with confidence.',
    icon: SecurityIcon,
    iconColor: '#0D9488',
    bgColor: 'rgba(13, 148, 136, 0.08)',
    key: 'cybersecurity-services'
  },
  {
    title: 'UI/UX Design',
    desc: 'Design experiences that are intuitive, engaging and effective.',
    icon: PaletteIcon,
    iconColor: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.08)',
    key: 'ui-ux-design-services'
  },
  {
    title: 'IT Consulting',
    desc: 'Strategic technology consulting to solve complex challenges.',
    icon: GroupsIcon,
    iconColor: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.08)',
    key: 'managed-services'
  }
];

const OurServices: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  const onOpenService = (key: string) => {
    navigate(`/services?service=${encodeURIComponent(key)}`);
  };

  return (
    <Box
      sx={{
        py: { xs: 4, md: 6 },
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          sx={{
            textAlign: 'left',
            mb: { xs: 5, md: 7 },
          }}
        >
          <Typography component="span" sx={eyebrowSx}>
            OUR SERVICES
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.25rem', lg: '2.5rem' },
              color: 'text.primary',
              mt: 1,
            }}
          >
            Solutions Designed for the{' '}
            <Box
              component="span"
              sx={{
                display: 'inline',
                background: isLight
                  ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)'
                  : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)',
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
              Future
            </Box>
          </Typography>
        </Box>

        {/* Services Grid Layout */}
        <Box
          sx={{
            display: 'grid',
            // Desktop: 4 columns, Tablet: 3 columns, Mobile: 2 columns
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)'
            },
            gap: { xs: 2, md: 3 },
          }}
        >
          {homepageServices.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <Box
                key={service.key}
                component={motion.div}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => onOpenService(service.key)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  minHeight: { xs: 155, sm: 190, md: 190 },
                  pt: { xs: 1.75, sm: 2.5, md: 2.75 },
                  pb: { xs: 1.25, sm: 1.75, md: 2 },
                  px: { xs: 1.75, sm: 2.5, md: 2.75 },
                  borderRadius: '20px',
                  backgroundColor: isLight ? '#ffffff' : 'rgba(30, 41, 59, 0.45)',
                  border: '1px solid',
                  borderColor: isLight ? `${service.iconColor}40` : `${service.iconColor}33`,
                  boxShadow: isLight
                    ? `0 10px 25px -10px ${service.iconColor}15`
                    : '0 20px 40px -15px rgba(0, 0, 0, 0.25)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    borderColor: service.iconColor,
                    boxShadow: isLight
                      ? `0 20px 35px -10px ${service.iconColor}25`
                      : `0 25px 45px -15px ${service.iconColor}40`,
                    '& .arrow-icon': {
                      transform: 'translateX(4px)',
                      color: service.iconColor,
                    }
                  }
                }}
              >
                {/* Content block */}
                <Box>
                  {/* Icon & Title Row (stacked on mobile, inline on sm+) */}
                  <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    gap: { xs: 1, sm: 1.5 },
                    mb: 1.75
                  }}>
                    <Box
                      sx={{
                        width: { xs: 34, sm: 42, md: 46 },
                        height: { xs: 34, sm: 42, md: 46 },
                        borderRadius: '10px',
                        backgroundColor: service.bgColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <IconComponent
                        sx={{
                          color: service.iconColor,
                          fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.4rem' }
                        }}
                      />
                    </Box>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        fontSize: { xs: '0.78rem', sm: '0.95rem', md: '1.05rem', lg: '1.15rem' },
                        color: 'text.primary',
                        lineHeight: 1.2,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {service.title}
                    </Typography>
                  </Box>

                  {/* Short Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: { xs: '0.7rem', sm: '0.78rem', md: '0.84rem' },
                      lineHeight: 1.45,
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      mb: 0,
                    }}
                  >
                    {service.desc}
                  </Typography>
                </Box>

                {/* Arrow Icon in Bottom Right */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%', mt: 1 }}>
                  <ArrowForwardIcon
                    className="arrow-icon"
                    sx={{
                      fontSize: { xs: '0.95rem', sm: '1.1rem' },
                      color: 'text.secondary',
                      transition: 'transform 0.25s, color 0.25s',
                    }}
                  />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default OurServices;
