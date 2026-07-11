import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  useTheme,
} from '@mui/material';
import { motion } from 'framer-motion';
import { eyebrowSx, revealUp } from '../../design';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import AgentGuardImg from '../../assets/AgentGuard.webp';
import ShiftLeftImg from '../../assets/ShiftLeft.webp';
import LangOrcImg from '../../assets/Langorc.webp';

// Inline SVG wordmark component to handle adaptive coloring
interface ActaCladWordmarkProps {
  isDark: boolean;
  height: { xs: number; sm: number; md: number };
}

const ActaCladWordmark: React.FC<ActaCladWordmarkProps> = ({ isDark, height }) => {
  const actaColor = isDark ? '#ffffff' : '#0c0c0b';
  const cladColor = '#c79c53';
  return (
    <Box
      component="svg"
      id="Layer_1"
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 515 701 120"
      sx={{
        height: height,
        width: 'auto',
        display: 'block',
      }}
    >
      <g>
        {/* ACTA paths & dots */}
        <path
          fill={actaColor}
          d="M15.6,625.44c-.6,1.27-1.2,2.1-1.8,2.5-.6.4-1.5.6-2.7.6H2.2c-1.47,0-2.2-.47-2.2-1.4,0-.33.17-.9.5-1.7l31.1-63.5c.93-2,1.7-3.33,2.3-4,.6-.67,1.27-1,2-1s1.37.33,1.9,1c.53.67,1.3,2,2.3,4l31.3,63.5c.33.8.5,1.37.5,1.7,0,.93-.73,1.4-2.2,1.4h-9.5c-1.13,0-2-.2-2.6-.6-.6-.4-1.2-1.23-1.8-2.5l-20.2-42.6-20,42.6Z"
        />
        <path
          fill={actaColor}
          d="M145.6,610.24c.73-.6,1.37-.9,1.9-.9s1.07.37,1.6,1.1l4.4,6.3c.4.6.6,1.1.6,1.5,0,.33-.1.67-.3,1-.2.33-.53.7-1,1.1-3.6,3-7.63,5.32-12.1,6.95-4.47,1.63-9.13,2.45-14,2.45-6.8,0-12.98-1.55-18.55-4.65-5.57-3.1-9.95-7.38-13.15-12.85-3.2-5.47-4.8-11.6-4.8-18.4s1.62-13.17,4.85-18.7c3.23-5.53,7.67-9.88,13.3-13.05,5.63-3.17,11.98-4.75,19.05-4.75,4.87,0,9.47.83,13.8,2.5,4.33,1.67,8.27,3.93,11.8,6.8.33.33.6.65.8.95.2.3.3.58.3.85,0,.47-.23,1.03-.7,1.7l-4.4,6.2c-.6.8-1.2,1.2-1.8,1.2-.47,0-1.07-.27-1.8-.8-2.67-2-5.53-3.57-8.6-4.7-3.07-1.13-6.27-1.7-9.6-1.7-4.2,0-8.02.98-11.45,2.95-3.43,1.97-6.13,4.72-8.1,8.25-1.97,3.53-2.95,7.57-2.95,12.1s.98,8.35,2.95,11.85c1.97,3.5,4.65,6.25,8.05,8.25s7.23,3,11.5,3c6.87,0,13-2.17,18.4-6.5Z"
        />
        <path
          fill={actaColor}
          d="M232.55,570.99c-.37.37-.98.55-1.85.55h-17.2c-.47,0-.8.1-1,.3-.2.2-.3.53-.3,1v53.3c0,.87-.2,1.48-.6,1.85-.4.37-1.03.55-1.9.55h-9.1c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-53.3c0-.47-.12-.8-.35-1-.23-.2-.58-.3-1.05-.3h-17.2c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-8.2c0-.87.18-1.48.55-1.85.37-.37.98-.55,1.85-.55h51.1c.87,0,1.48.18,1.85.55.37.37.55.98.55,1.85v8.2c0,.87-.18,1.48-.55,1.85Z"
        />
        <path
          fill={actaColor}
          d="M261.4,625.44c-.6,1.27-1.2,2.1-1.8,2.5-.6.4-1.5.6-2.7.6h-8.9c-1.47,0-2.2-.47-2.2-1.4,0-.33.17-.9.5-1.7l31.1-63.5c.93-2,1.7-3.33,2.3-4,.6-.67,1.27-1,2-1s1.37.33,1.9,1c.53.67,1.3,2,2.3,4l31.3,63.5c.33.8.5,1.37.5,1.7,0,.93-.73,1.4-2.2,1.4h-9.5c-1.13,0-2-.2-2.6-.6-.6-.4-1.2-1.23-1.8-2.5l-20.2-42.6-20,42.6Z"
        />
        <circle fill={actaColor} cx="33.97" cy="614.89" r="6" />
        <circle fill={actaColor} cx="281.76" cy="614.89" r="6" />

        {/* CLAD paths & dots */}
        <path
          fill={cladColor}
          d="M437.4,610.24c.73-.6,1.37-.9,1.9-.9s1.07.37,1.6,1.1l4.4,6.3c.4.6.6,1.1.6,1.5,0,.33-.1.67-.3,1-.2.33-.53.7-1,1.1-3.6,3-7.63,5.32-12.1,6.95-4.47,1.63-9.13,2.45-14,2.45-6.8,0-12.98-1.55-18.55-4.65-5.57-3.1-9.95-7.38-13.15-12.85-3.2-5.47-4.8-11.6-4.8-18.4s1.62-13.17,4.85-18.7c3.23-5.53,7.67-9.88,13.3-13.05,5.63-3.17,11.98-4.75,19.05-4.75,4.87,0,9.47.83,13.8,2.5,4.33,1.67,8.27,3.93,11.8,6.8.33.33.6.65.8.95s.3.58.3.85c0,.47-.23,1.03-.7,1.7l-4.4,6.2c-.6.8-1.2,1.2-1.8,1.2-.47,0-1.07-.27-1.8-.8-2.67-2-5.53-3.57-8.6-4.7-3.07-1.13-6.27-1.7-9.6-1.7-4.2,0-8.02.98-11.45,2.95-3.43,1.97-6.13,4.72-8.1,8.25-1.97,3.53-2.95,7.57-2.95,12.1s.98,8.35,2.95,11.85c1.97,3.5,4.65,6.25,8.05,8.25,3.4,2,7.23,3,11.5,3,6.87,0,13-2.17,18.4-6.5Z"
        />
        <path
          fill={cladColor}
          d="M487.4,615.24c.2.2.53.3,1,.3h27.5c.87,0,1.48.18,1.85.55.37.37.55.98.55,1.85v8.2c0,.87-.18,1.48-.55,1.85-.37.37-.98.55-1.85.55h-40.4c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-65.2c0-.87.18-1.48.55-1.85s.98-.55,1.85-.55h9.1c.87,0,1.5.18,1.9.55.4.37.6.98.6,1.85v53.3c0,.47.1.8.3,1Z"
        />
        <path
          fill={cladColor}
          d="M557.1,625.44c-.6,1.27-1.2,2.1-1.8,2.5-.6.4-1.5.6-2.7.6h-8.9c-1.47,0-2.2-.47-2.2-1.4,0-.33.17-.9.5-1.7l31.1-63.5c.93-2,1.7-3.33,2.3-4,.6-.67,1.27-1,2-1s1.37.33,1.9,1c.53.67,1.3,2,2.3,4l31.3,63.5c.33.8.5,1.37.5,1.7,0,.93-.73,1.4-2.2,1.4h-9.5c-1.13,0-2-.2-2.6-.6-.6-.4-1.2-1.23-1.8-2.5l-20.2-42.6-20,42.6Z"
        />
        <path
          fill={cladColor}
          d="M638.25,559.09c.37-.37.98-.55,1.85-.55h22.9c7.87,0,14.67,1.4,20.4,4.2,5.73,2.8,10.1,6.78,13.1,11.95,3,5.17,4.5,11.18,4.5,18.05,0,7.27-1.57,13.58-4.7,18.95-3.13,5.37-7.68,9.52-13.65,12.45-5.97,2.93-13.05,4.4-21.25,4.4h-21.3c-.87,0-1.48-.18-1.85-.55-.37-.37-.55-.98-.55-1.85v-65.2c0-.87.18-1.48.55-1.85ZM652,571.84c-.2.2-.3.53-.3,1v41.4c0,.47.1.8.3,1,.2.2.53.3,1,.3h8.4c5.33,0,9.88-.9,13.65-2.7,3.77-1.8,6.62-4.37,8.55-7.7,1.93-3.33,2.9-7.3,2.9-11.9s-.97-8.23-2.9-11.5c-1.93-3.27-4.75-5.78-8.45-7.55-3.7-1.77-8.15-2.65-13.35-2.65h-8.8c-.47,0-.8.1-1,.3Z"
        />
        <circle fill={cladColor} cx="577.93" cy="614.89" r="6" />
      </g>
    </Box>
  );
};

interface ImageScrollerProps {
  images: string[];
  isDark: boolean;
  borderColor: string;
}

const ImageScroller: React.FC<ImageScrollerProps> = ({ images, isDark, borderColor }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / clientWidth);
      setActiveIndex(index);
    }
  };

  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      const clientWidth = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({
        left: index * clientWidth,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        zIndex: 1, // Keep above background glow
        width: '100%',
        borderRadius: '20px',
        border: `1.5px solid ${borderColor}`,
        boxShadow: isDark ? '0 25px 60px -15px rgba(0,0,0,0.6)' : '0 25px 60px -15px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: isDark ? '0 30px 70px -10px rgba(0,0,0,0.7)' : '0 30px 70px -10px rgba(0,0,0,0.12)',
        },
      }}
    >
      {/* Browser Header Bar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.1,
          px: 2.2,
          py: 1.3,
          backgroundColor: isDark ? 'rgba(30, 41, 59, 0.75)' : 'rgba(248, 250, 252, 0.85)',
          borderBottom: `1.5px solid ${borderColor}`,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Dot Controls */}
        <Box sx={{ display: 'flex', gap: 0.8 }}>
          <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
          <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
          <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#27C93F' }} />
        </Box>
        {/* Fake URL Bar */}
        <Box
          sx={{
            flex: 1,
            mx: { xs: 2.2, sm: 6 },
            height: 22,
            borderRadius: '6px',
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.45)' : 'rgba(255, 255, 255, 0.75)',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.66rem',
            color: isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)',
            fontFamily: '"SF Pro Text", -apple-system, sans-serif',
            letterSpacing: '0.02em',
            userSelect: 'none',
          }}
        >
          actaclad.agentguard.com
        </Box>
      </Box>
      {/* Horizontal Scroll Snap Container */}
      <Box
        ref={scrollRef}
        onScroll={handleScroll}
        sx={{
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
          msOverflowStyle: 'none', // IE/Edge
          scrollbarWidth: 'none', // Firefox
          '&::-webkit-scrollbar': {
            display: 'none', // Chrome/Safari
          },
        }}
      >
        {images.map((img, index) => (
          <Box
            key={index}
            sx={{
              flex: '0 0 100%',
              scrollSnapAlign: 'start',
              width: '100%',
              display: 'block',
            }}
          >
            <Box
              component="img"
              src={img}
              alt={`AgentGuard Dashboard Mockup Slide ${index + 1}`}
              sx={{
                width: '100%',
                height: 'auto',
                display: 'block',
                userSelect: 'none',
              }}
            />
          </Box>
        ))}
      </Box>


      {/* Bottom Dot Indicators */}
      {images.length > 1 && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 1,
            zIndex: 2,
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            py: 0.75,
            px: 1.5,
            borderRadius: '999px',
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.03)'}`,
          }}
        >
          {images.map((_, index) => (
            <Box
              key={index}
              onClick={() => scrollTo(index)}
              sx={{
                width: activeIndex === index ? 16 : 6,
                height: 6,
                borderRadius: '999px',
                backgroundColor: activeIndex === index
                  ? '#c79c53' // ActaClad Gold Color
                  : (isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)'),
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

interface PremiumExploreButtonProps {
  href: string;
  label: string;
  color?: string;
  hoverColor?: string;
}

const PremiumExploreButton: React.FC<PremiumExploreButtonProps> = ({
  href,
  label,
  color = '#c79c53',
  hoverColor = '#e2be7a',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      component={motion.a}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileTap={{ scale: 0.98 }}
      sx={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        color: color,
        textDecoration: 'none',
        cursor: 'pointer',
        py: 0.5,
        fontWeight: 700,
        fontSize: '1.05rem',
        transition: 'color 0.3s ease',
        '&:hover': {
          color: hoverColor,
        },
      }}
    >
      {/* Button Text */}
      <Typography
        component="span"
        sx={{
          fontWeight: 700,
          fontSize: '1.05rem',
          letterSpacing: '0.02em',
          userSelect: 'none',
        }}
      >
        {label}
      </Typography>

      {/* Animated Arrow Icon */}
      <Box
        component={motion.div}
        animate={{
          x: isHovered ? 6 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        sx={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <ArrowForwardIcon sx={{ fontSize: '1.25rem' }} />
      </Box>

      {/* Underline Animation */}
      <Box
        component={motion.div}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          backgroundColor: 'currentColor',
          transformOrigin: 'left',
        }}
      />
    </Box>
  );
};

const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  // Modern UI Colors aligned with the global theme
  const modeColors = {
    primary: '#007CC4', // Aanseaa Blue Accent
    secondary: '#0063A6', // Secondary brand blue
    accent: '#2693D4',
    background: isDark ? '#0F172A' : '#FFFDF5', // Matching site theme background
    card: isDark ? '#1E293B' : '#FFFFFF', // Pop white cards on light cream background
    text: isDark ? '#FFFFFF' : '#111827',
    border: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
    textMuted: isDark ? '#94A3B8' : '#5F6B84',
    glow: isDark ? 'rgba(0, 124, 196, 0.15)' : 'rgba(0, 124, 196, 0.04)',
  };



  // Bottom Product Suite Cards
  const productCards = [
    {
      name: 'ShiftLeft',
      category: 'AI Quality & Productivity',
      description: 'Improve AI quality with testing, evaluation, benchmarking, and continuous optimization.',
      icon: AutoAwesomeOutlinedIcon,
      color: '#EA580C',
      hoverColor: '#FF7C33', // Bright Orange
      glow: 'rgba(234, 88, 12, 0.15)',
      link: 'https://agentgaurd-a0acc6egbhced0dc.centralindia-01.azurewebsites.net/auth/sign-in',
    },
    {
      name: 'LangOrch',
      category: 'AI Orchestration',
      description: 'Build and orchestrate intelligent AI workflows across enterprise systems.',
      icon: AccountTreeOutlinedIcon,
      color: '#9C6644',
      hoverColor: '#B6825F', // Bright Tan/Wood
      glow: 'rgba(156, 102, 68, 0.15)',
      link: 'https://agentgaurd-a0acc6egbhced0dc.centralindia-01.azurewebsites.net/auth/sign-in',
    },
  ];

  return (
    <Box
      id="actaclad-showcase"
      sx={{
        pt: { xs: 6, md: 9 },
        pb: { xs: 4, md: 5 },
        backgroundColor: modeColors.background,
        position: 'relative',
        overflow: 'hidden',
        transition: 'background-color 0.4s ease',
      }}
    >


      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>

        {/* Two-Column Hero Showcase */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '4.2fr 5.8fr' },
            gap: { xs: 6, lg: 8 },
            alignItems: 'center',
            mb: { xs: 6, md: 8 },
          }}
        >

          {/* Left Column (40%) */}
          <Box
            component={motion.div}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Section Header */}
            <Box sx={{ mb: { xs: 3, md: 4 }, textAlign: 'left', maxWidth: 860 }}>
              <Typography
                component="span"
                sx={eyebrowSx}
              >
                PART OF THE AANSEAA ECOSYSTEM
              </Typography>

              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  mb: 0,
                  mt: 1,
                }}
              >
                <ActaCladWordmark
                  isDark={isDark}
                  height={{ xs: 24, sm: 30, md: 36 }}
                />
              </Box>
            </Box>

            <Typography
              variant="body1"
              sx={{
                color: modeColors.textMuted,
                lineHeight: 1.7,
                mb: 3,
                fontSize: '1.02rem',
              }}
            >
              ActaClad, an Aanseaa Group company, empowers enterprises with <Box component="span" sx={{ fontWeight: 700, color: modeColors.primary }}>AgentGuard</Box>, a unified platform for securing, monitoring, and governing Agentic AI. Built on four core pillars—<Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Observability</Box>, <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Evaluation</Box>, <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Security</Box>, and <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>Governance</Box>—it enables organizations to deploy production-ready AI agents with confidence.
            </Typography>



            {/* CTA Buttons & Trust Text */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
              <PremiumExploreButton
                href="https://actaclad.com/"
                label="Actaclad"
              />
              <Typography
                variant="caption"
                sx={{
                  color: modeColors.textMuted,
                  fontSize: '0.82rem',
                  fontStyle: 'italic',
                }}
              >
                Trusted by enterprises building Agentic AI.
              </Typography>
            </Box>
          </Box>

          {/* Right Column (58%) - AgentGuard Mockup Image Carousel */}
          <Box
            component={motion.div}
            variants={revealUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            sx={{
              width: '100%',
              maxWidth: 780,
              ml: { md: 'auto' },
              position: 'relative', // Position context for background glow
            }}
          >
            {/* Ambient Background Glow Accent */}
            <Box
              sx={{
                position: 'absolute',
                top: '-10%',
                left: '-10%',
                right: '-10%',
                bottom: '-10%',
                background: isDark
                  ? 'radial-gradient(circle, rgba(0, 124, 196, 0.22) 0%, rgba(199, 156, 83, 0.12) 50%, transparent 75%)'
                  : 'radial-gradient(circle, rgba(0, 124, 196, 0.08) 0%, rgba(199, 156, 83, 0.04) 50%, transparent 75%)',
                filter: 'blur(50px)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />

            <ImageScroller
              images={[AgentGuardImg, AgentGuardImg, AgentGuardImg]}
              isDark={isDark}
              borderColor={modeColors.border}
            />
          </Box>
        </Box>

        {/* Bottom Section - Our Product Suite */}
        <Box sx={{ borderTop: `1px solid ${modeColors.border}`, pt: { xs: 5, md: 6 } }}>
          <Box sx={{ mb: 6, textAlign: 'left' }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                pb: 0.5,
                fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.25rem', lg: '2.5rem' },
                color: 'text.primary',
              }}
            >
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
                Product Suite
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: modeColors.textMuted,
                lineHeight: 1.7,
                fontSize: '1.02rem',
                mt: 1.8,
              }}
            >
              Build intelligent Agentic AI faster with{' '}
              <Box
                component="span"
                sx={{
                  color: modeColors.primary,
                  fontWeight: 700,
                }}
              >
                ShiftLeft
              </Box>{' '}
              and{' '}
              <Box
                component="span"
                sx={{
                  color: modeColors.primary,
                  fontWeight: 700,
                }}
              >
                Langorc
              </Box>
              , Aanseaa's powerful no-code AI platforms.
            </Typography>
          </Box>

          {/* Tabs Navigation Bar */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: { xs: 1.5, sm: 2.5 },
              mb: 6,
              flexWrap: 'wrap',
            }}
          >
            {productCards.map((prod, idx) => {
              const isActive = activeTab === idx;
              const CardIcon = prod.icon;
              return (
                <Box
                  key={prod.name}
                  component="button"
                  onClick={() => setActiveTab(idx)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    px: { xs: 2.5, sm: 3.5 },
                    py: 1.25,
                    borderRadius: '999px',
                    border: '1px solid',
                    borderColor: isActive
                      ? prod.color
                      : isDark
                        ? 'rgba(255, 255, 255, 0.08)'
                        : 'rgba(0, 0, 0, 0.08)',
                    backgroundColor: isActive
                      ? `${prod.color}10`
                      : isDark
                        ? '#111827'
                        : '#FFFFFF',
                    color: isActive ? prod.color : 'text.secondary',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: { xs: '0.82rem', sm: '0.88rem' },
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: isActive
                      ? `0 4px 12px ${prod.color}15`
                      : 'none',
                    '&:hover': {
                      borderColor: isActive ? prod.color : isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <CardIcon sx={{ fontSize: { xs: '1.05rem', sm: '1.2rem' } }} />
                  {prod.name}
                </Box>
              );
            })}
          </Box>

          {/* Active Product Panel */}
          {productCards.map((prod, idx) => {
            if (activeTab !== idx) return null;

            // Map visual mockups
            const mockupImg = prod.name === 'ShiftLeft' ? ShiftLeftImg : LangOrcImg;

            // Map bullet features
            const features = prod.name === 'ShiftLeft'
              ? ['No-Code AI Agent Builder', 'Workflow Automation', 'Enterprise Integrations']
              : ['Multi-Agent Flow Orchestration', 'Enterprise API Integration', 'Intelligent Query Routing'];

            return (
              <Box
                key={prod.name}
                component={motion.div}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1.25fr' },
                  gap: { xs: 4, md: 5 },
                  alignItems: 'center',
                  backgroundColor: isDark ? 'rgba(17, 24, 39, 0.35)' : 'rgba(255, 255, 255, 0.35)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'}`,
                  borderRadius: '20px',
                  p: { xs: 3, sm: 4 },
                }}
              >
                {/* Left Side: Product Info */}
                <Box>
                  {/* Category Tag */}
                  <Typography
                    variant="caption"
                    sx={{
                      color: prod.color,
                      fontWeight: 700,
                      fontSize: '0.72rem',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      display: 'block',
                      mb: 1,
                    }}
                  >
                    {prod.category}
                  </Typography>

                  {/* Title */}
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: '1.75rem', sm: '2.1rem' },
                      color: modeColors.text,
                      letterSpacing: '-0.02em',
                      mb: 1.25,
                    }}
                  >
                    {prod.name}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: modeColors.textMuted,
                      lineHeight: 1.65,
                      fontSize: '0.98rem',
                      mb: 2.5,
                    }}
                  >
                    {prod.description}
                  </Typography>

                  {/* Bullet features */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
                    {features.map((feat) => (
                      <Box key={feat} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: prod.color,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: modeColors.text,
                            fontWeight: 550,
                            fontSize: '0.9rem',
                          }}
                        >
                          {feat}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  {/* CTA Button */}
                  <PremiumExploreButton
                    href={prod.link}
                    label={prod.name}
                    color={prod.color}
                    hoverColor={prod.hoverColor}
                  />
                </Box>

                {/* Right Side: Mockup Image */}
                <Box
                  sx={{
                    borderRadius: '16px',
                    border: `1.5px solid ${modeColors.border}`,
                    boxShadow: isDark ? '0 20px 40px -15px rgba(0,0,0,0.5)' : '0 20px 40px -15px rgba(0,0,0,0.06)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: isDark ? '0 25px 50px -10px rgba(0,0,0,0.6)' : '0 25px 50px -10px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={mockupImg}
                    alt={`${prod.name} Dashboard Mockup`}
                    sx={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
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

export default ProductShowcase;
