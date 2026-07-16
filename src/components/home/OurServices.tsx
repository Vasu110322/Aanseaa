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

import { eyebrowSx, premiumGlassCardSx } from '../../design';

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

interface ServiceBackgroundSvgProps {
  serviceKey: string;
  color: string;
}

const ServiceBackgroundSvg: React.FC<ServiceBackgroundSvgProps> = ({ serviceKey, color }) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const opacity = isLight ? 0.05 : 0.09;

  const svgStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '-15px',
    right: '-15px',
    width: '120px',
    height: '120px',
    opacity: opacity,
    pointerEvents: 'none',
    transform: 'rotate(15deg)',
    color: color,
    zIndex: 0,
    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
  };

  switch (serviceKey) {
    case 'intelligent-automation-ai-services': // AI & Automation
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <circle cx="50" cy="50" r="9" strokeWidth="1.5" />
          <circle cx="20" cy="50" r="5" strokeWidth="1.2" fill="currentColor" />
          <circle cx="50" cy="20" r="5" strokeWidth="1.2" fill="currentColor" />
          <circle cx="50" cy="80" r="5" strokeWidth="1.2" fill="currentColor" />
          <circle cx="80" cy="50" r="5" strokeWidth="1.2" fill="currentColor" />
          <line x1="25" y1="50" x2="41" y2="50" strokeWidth="1.2" />
          <line x1="59" y1="50" x2="75" y2="50" strokeWidth="1.2" />
          <line x1="50" y1="25" x2="50" y2="41" strokeWidth="1.2" />
          <line x1="50" y1="59" x2="50" y2="75" strokeWidth="1.2" />
          <path d="M 28 32 C 40 40 60 40 72 32" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M 28 68 C 40 60 60 60 72 68" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      );
    case 'application-development': // Web Development
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <rect x="10" y="15" width="80" height="70" rx="6" strokeWidth="1.5" />
          <line x1="10" y1="32" x2="90" y2="32" strokeWidth="1" />
          <circle cx="20" cy="23" r="2" fill="currentColor" />
          <circle cx="28" cy="23" r="2" fill="currentColor" />
          <circle cx="36" cy="23" r="2" fill="currentColor" />
          <path d="M 38 48 L 26 56 L 38 64" strokeWidth="1.5" />
          <path d="M 62 48 L 74 56 L 62 64" strokeWidth="1.5" />
          <line x1="53" y1="44" x2="47" y2="68" strokeWidth="1.5" />
        </svg>
      );
    case 'mobile-web-development': // Mobile App Development
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <rect x="25" y="10" width="50" height="80" rx="8" strokeWidth="1.5" />
          <rect x="30" y="20" width="40" height="52" rx="3" strokeDasharray="2 2" />
          <circle cx="50" cy="80" r="4" strokeWidth="1.5" />
          <line x1="44" y1="14" x2="56" y2="14" strokeWidth="1.5" />
          <circle cx="42" cy="30" r="3" fill="currentColor" />
          <rect x="49" y="28" width="15" height="4" rx="1" fill="currentColor" />
          <circle cx="58" cy="45" r="3" fill="currentColor" />
          <rect x="35" y="43" width="18" height="4" rx="1" fill="currentColor" />
        </svg>
      );
    case 'devops-cloud-services': // Cloud & DevOps
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <path d="M 25 58 A 16 16 0 0 1 35 28 A 20 20 0 0 1 70 30 A 16 16 0 0 1 75 58 Z" strokeWidth="1.5" />
          <circle cx="50" cy="46" r="4" fill="currentColor" />
          <circle cx="36" cy="56" r="4" fill="currentColor" />
          <circle cx="64" cy="56" r="4" fill="currentColor" />
          <line x1="50" y1="46" x2="36" y2="56" strokeWidth="1" />
          <line x1="50" y1="46" x2="64" y2="56" strokeWidth="1" />
          <path d="M 40 72 L 50 64 L 60 72" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="50" y1="64" x2="50" y2="82" strokeWidth="1.5" />
        </svg>
      );
    case 'data-services': // Data & Analytics
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <line x1="15" y1="15" x2="15" y2="85" strokeWidth="1.5" />
          <line x1="15" y1="85" x2="85" y2="85" strokeWidth="1.5" />
          <rect x="25" y="55" width="10" height="30" fill="currentColor" opacity="0.3" />
          <rect x="43" y="40" width="10" height="45" fill="currentColor" opacity="0.3" />
          <rect x="61" y="25" width="10" height="60" fill="currentColor" opacity="0.3" />
          <path d="M 15 65 Q 35 30, 55 50 T 85 15" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="37" cy="42" r="3" fill="currentColor" />
          <circle cx="57" cy="52" r="3" fill="currentColor" />
          <circle cx="85" cy="15" r="3" fill="currentColor" />
        </svg>
      );
    case 'cybersecurity-services': // Cybersecurity
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <path d="M25,22 C40,22 50,12 50,12 C50,12 60,22 75,22 C75,52 65,77 50,87 C35,77 25,52 25,22 Z" strokeWidth="1.5" />
          <circle cx="50" cy="42" r="6" strokeWidth="1.5" />
          <path d="M50,48 L50,62" strokeWidth="1.5" />
          <rect x="42" y="62" width="16" height="6" rx="2" fill="currentColor" />
          <path d="M 37 32 A 16 16 0 0 1 63 32" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    case 'ui-ux-design-services': // UI/UX Design
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <circle cx="50" cy="50" r="34" strokeWidth="1" strokeDasharray="4 4" />
          <rect x="25" y="25" width="50" height="50" rx="6" strokeWidth="1.2" />
          <circle cx="50" cy="50" r="12" strokeWidth="1.5" />
          <line x1="50" y1="5" x2="50" y2="95" strokeWidth="0.8" opacity="0.5" />
          <line x1="5" y1="50" x2="95" y2="50" strokeWidth="0.8" opacity="0.5" />
          <path d="M 20 20 L 30 20 L 20 30 Z" fill="currentColor" />
          <path d="M 80 80 L 70 80 L 80 70 Z" fill="currentColor" />
        </svg>
      );
    case 'managed-services': // IT Consulting
      return (
        <svg className="bg-dec-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" style={svgStyle}>
          <circle cx="50" cy="50" r="12" strokeWidth="1.5" />
          <circle cx="20" cy="25" r="7" strokeWidth="1.2" />
          <circle cx="80" cy="25" r="7" strokeWidth="1.2" />
          <circle cx="20" cy="75" r="7" strokeWidth="1.2" />
          <circle cx="80" cy="75" r="7" strokeWidth="1.2" />
          <line x1="28" y1="31" x2="40" y2="41" strokeWidth="1.2" />
          <line x1="72" y1="31" x2="60" y2="41" strokeWidth="1.2" />
          <line x1="28" y1="69" x2="40" y2="59" strokeWidth="1.2" />
          <line x1="72" y1="69" x2="60" y2="59" strokeWidth="1.2" />
          <circle cx="50" cy="50" r="28" strokeWidth="0.8" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return null;
  }
};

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
            OUR EXPERTISE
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
                  ...premiumGlassCardSx(theme),
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  minHeight: { xs: 155, sm: 190, md: 190 },
                  pt: { xs: 1.75, sm: 2.5, md: 2.75 },
                  pb: { xs: 1.25, sm: 1.75, md: 2 },
                  px: { xs: 1.75, sm: 2.5, md: 2.75 },
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    borderColor: service.iconColor,
                    boxShadow: isLight
                      ? `0 20px 35px -10px ${service.iconColor}22, inset 0 1px 0 0 rgba(255, 255, 255, 0.6)`
                      : `0 25px 45px -15px ${service.iconColor}35, inset 0 1px 0 0 rgba(255, 255, 255, 0.12)`,
                    transform: 'translateY(-6px)',
                    '& .arrow-icon': {
                      transform: 'translateX(4px)',
                      color: service.iconColor,
                    },
                    '& .bg-dec-svg': {
                      transform: 'rotate(18deg) scale(1.08)',
                      opacity: isLight ? 0.13 : 0.22,
                    },
                    '& .card-glow': {
                      opacity: 1,
                    }
                  }
                }}
              >
                {/* Glow Effect Background Overlay */}
                <Box
                  className="card-glow"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: isLight
                      ? `radial-gradient(circle 140px at 85% 85%, ${service.iconColor}15, transparent 80%)`
                      : `radial-gradient(circle 140px at 85% 85%, ${service.iconColor}20, transparent 80%)`,
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    pointerEvents: 'none',
                    zIndex: 0,
                  }}
                />

                {/* Background Decorative SVG */}
                <ServiceBackgroundSvg serviceKey={service.key} color={service.iconColor} />

                {/* Content block */}
                <Box sx={{ position: 'relative', zIndex: 1 }}>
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
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%', mt: 1, position: 'relative', zIndex: 1 }}>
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
