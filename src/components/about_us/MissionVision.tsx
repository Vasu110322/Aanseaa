import React, { useState } from 'react';
import { Box, Typography, Container, useTheme, useMediaQuery } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { eyebrowSx } from '../../design';

import ourMissionImg from '../../assets/aanseaa_mission_tech_3d.webp';
import ourVisionImg from '../../assets/aanseaa_vision_tech_3d.webp';
import coreValuesImg from '../../assets/aanseaa_values_tech_3d.webp';

type TabKey = 'mission' | 'vision' | 'values';

const tabImages: Record<TabKey, string> = {
  mission: ourMissionImg,
  vision: ourVisionImg,
  values: coreValuesImg,
};

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: 'mission', label: 'Our Mission' },
  { key: 'vision', label: 'Our Vision' },
  { key: 'values', label: 'Core Values' },
];

const contentData: Record<TabKey, {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
}> = {
  mission: {
    eyebrow: 'OUR MISSION',
    heading: 'Empowering Customer Success',
    paragraphs: [
      'We empower organizations with intelligent AI and digital solutions that streamline operations, accelerate innovation, and drive sustainable growth.',
    ],
    bullets: [
      'Optimizing workflows to automate processes and enhance efficiency.',
      "Build scalable digital experiences for modern enterprises.",
      'Drive innovation through intelligent platforms and workflows.',
    ],
  },
  vision: {
    eyebrow: 'OUR VISION',
    heading: 'To evolve innovative and sustainable solutions',
    paragraphs: [
      'Our values define how we innovate, collaborate, and deliver meaningful technology solutions that create lasting value for our customers.',
    ],
    bullets: [
      'Continuously creating solutions that solve real business challenges',
      'Building lasting partnerships through trust and exceptional service.',
      'Delivering high-quality, reliable, and scalable technology solutions.',
    ],
  },
  values: {
    eyebrow: 'OUR CORE VALUE',
    heading: 'Enhancing Operations, Reducing Costs',
    paragraphs: [
      'We combine industry expertise with innovative thinking to understand business challenges deeply and deliver strategic technology solutions tailored to organizational goals.',
    ],
    bullets: [
      'Consulting and custom software development to AI solutions.',
      'Comprehensive digital services that support scalable business growth.',
      'Ensure reliability, performance, and complete client satisfaction.',
    ],
  },
};

const MissionVision: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeTab, setActiveTab] = useState<TabKey>('mission');

  return (
    <Box sx={{ py: { xs: 4, md: 6 }, backgroundColor: 'background.default', overflow: 'hidden' }}>
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box
          sx={{
            textAlign: 'left',
            mb: { xs: 4, md: 5 },
            maxWidth: 850,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography component="span" sx={[eyebrowSx, { mb: 2 }]}>
              WHAT DRIVES US
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mt: 1,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1.08,
                pb: 0.5,
                fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.25rem', lg: '2.5rem' },
                color: 'text.primary',
                mb: 2,
              }}
            >
              Built on{' '}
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
                  '@keyframes shimmer': {
                    '0%': { backgroundPosition: '0%' },
                    '100%': { backgroundPosition: '200%' },
                  }
                }}
              >
                Vision, Innovation & Values
              </Box>
            </Typography>
          </motion.div>
        </Box>

        {/* Accordion Container */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            height: { xs: 'auto', md: '420px' },
            minHeight: { xs: 'unset', md: 'unset' },
            gap: { xs: 2, md: 3 },
          }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const content = contentData[tab.key];

            return (
              <Box
                key={tab.key}
                component={motion.div}
                layout
                onClick={(e) => {
                  setActiveTab(tab.key);
                  if (isMobile) {
                    const container = e.currentTarget.parentElement;
                    if (container) {
                      const index = tabs.findIndex((t) => t.key === tab.key);
                      const containerRect = container.getBoundingClientRect();
                      const gap = 16;
                      const inactiveHeight = 60;
                      const finalTopOffset = index * inactiveHeight + index * gap;
                      const finalY = containerRect.top + window.scrollY + finalTopOffset - 60;

                      window.scrollTo({ top: finalY, behavior: 'smooth' });
                    }
                  }
                }}
                initial={false}
                animate={{
                  flex: isMobile ? 'none' : (isActive ? '3.5 1 0px' : '1 1 0px'),
                  height: isMobile ? (isActive ? 'auto' : '60px') : '100%',
                }}
                transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
                sx={{
                  position: 'relative',
                  cursor: isActive ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: isActive ? 'stretch' : 'flex-end',
                }}
              >
                {/* Active Tab Eyebrow - outside the visual card but tracking its center */}
                <AnimatePresence>
                  {isActive && (
                    <Box
                      component={motion.div}
                      initial={{ opacity: 0, y: 10, x: '-50%' }}
                      animate={{ opacity: 1, y: 0, x: '-50%' }}
                      exit={{ opacity: 0, y: 5, x: '-50%' }}
                      transition={{ duration: 0.25, delay: 0.1 }}
                      sx={{
                        position: 'absolute',
                        top: { xs: 16, md: -30 },
                        left: '50%',
                        zIndex: 10,
                        whiteSpace: 'nowrap',
                        pointerEvents: 'none',
                      }}
                    >
                      <Typography
                        sx={{
                          color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                          fontSize: { xs: '0.65rem', md: '0.75rem' },
                          fontWeight: 700,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {content.eyebrow}
                      </Typography>
                    </Box>
                  )}
                </AnimatePresence>

                {/* Inner Visual Card Container */}
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '32px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'flex-end',
                    border: isActive ? '1px solid rgba(0, 124, 196, 0.4)' : '1px solid rgba(255, 255, 255, 0.05)',
                    boxShadow: isActive ? '0 20px 60px rgba(0, 124, 196, 0.15)' : 'none',
                    transition: 'border 0.3s ease',
                    '&:hover': {
                      border: isActive ? '1px solid rgba(0, 124, 196, 0.4)' : '1px solid rgba(255, 255, 255, 0.15)',
                    }
                  }}
                >
                  {/* Background Image Element */}
                  <Box
                    component={motion.div}
                    animate={{ scale: isActive ? 1.0 : 1.15 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: `url('${tabImages[tab.key]}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      zIndex: 0,
                      filter: isActive
                        ? 'brightness(0.48) contrast(1.05)'
                        : 'brightness(0.75) contrast(0.9)',
                      transition: 'filter 0.6s ease',
                    }}
                  />

                  {/* Brand Color Tint Layer using mixBlendMode */}
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: theme.palette.primary.main,
                      mixBlendMode: 'color',
                      opacity: isActive ? 0.25 : 0.15,
                      zIndex: 1,
                      pointerEvents: 'none',
                      transition: 'opacity 0.6s ease',
                    }}
                  />

                  {/* Glassmorphic Gradient Overlay */}
                  <Box
                    component={motion.div}
                    animate={{
                      background: isActive
                        ? 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.85) 100%)'
                        : 'rgba(0,0,0,0.75)',
                    }}
                    transition={{ duration: 0.6 }}
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      zIndex: 2,
                    }}
                  />

                  {/* Content Container */}
                  <Box
                    sx={{
                      position: 'relative',
                      zIndex: 3,
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: isActive ? 'column' : { xs: 'row', md: 'column' },
                      justifyContent: isActive ? { xs: 'flex-start', md: 'center' } : 'center',
                      alignItems: 'center',
                      textAlign: isActive ? 'center' : 'left',
                      overflowY: 'hidden',
                      p: isActive ? { xs: '48px 16px 20px', md: 4 } : 0,
                    }}
                  >
                    {/* Inactive State Strip Title */}
                    <AnimatePresence>
                      {!isActive && (
                        <Typography
                          component={motion.div}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1, transition: { delay: 0.25, duration: 0.3 } }}
                          exit={{ opacity: 0, transition: { duration: 0.1 } }}
                          sx={{
                            color: 'rgba(255,255,255,0.6)',
                            fontWeight: 700,
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            writingMode: 'unset',
                            transform: { xs: 'none', md: 'rotate(-90deg)' },
                            transformOrigin: 'center',
                            whiteSpace: 'nowrap',
                            fontSize: { xs: '1rem', md: '1.25rem' },
                            transition: 'color 0.3s',
                            '&:hover': { color: '#FFFFFF' },
                          }}
                        >
                          {tab.label}
                        </Typography>
                      )}
                    </AnimatePresence>

                    {/* Active State Revealed Content */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.4, ease: 'easeOut' } }}
                          exit={{ opacity: 0, y: 10, transition: { duration: 0.15, ease: 'easeIn' } }}
                          style={{ width: '100%' }}
                        >
                          <Typography
                            variant="h2"
                            sx={{
                              fontWeight: 700,
                              fontSize: { xs: '1.25rem', sm: '1.6rem', md: '2.4rem' },
                              mb: 2,
                              color: '#FFFFFF',
                              lineHeight: 1.2,
                              maxWidth: 800,
                              textAlign: 'center',
                            }}
                          >
                            {(() => {
                              const words = content.heading.split(' ');
                              const numHighlight = words.length > 3 ? 2 : 1;
                              const highlight = words.splice(-numHighlight).join(' ');
                              const normal = words.join(' ');

                              return (
                                <React.Fragment>
                                  {normal}{' '}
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
                                      '@keyframes shimmer': {
                                        '0%': { backgroundPosition: '0%' },
                                        '100%': { backgroundPosition: '200%' },
                                      }
                                    }}
                                  >
                                    {highlight}
                                  </Box>
                                </React.Fragment>
                              );
                            })()}
                          </Typography>

                          <Box
                            sx={{
                              display: 'grid',
                              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                              gap: { xs: 2, md: 4 },
                            }}
                          >
                            {/* Paragraphs */}
                            <Box>
                              {content.paragraphs.map((p, i) => (
                                <Typography
                                  variant="body1"
                                  key={i}
                                  sx={{
                                    color: 'rgba(255, 255, 255, 0.85)',
                                    fontSize: { xs: '0.85rem', md: '0.95rem' },
                                    lineHeight: 1.6,
                                    mb: 2,
                                    textAlign: 'center',
                                  }}
                                >
                                  {p}
                                </Typography>
                              ))}
                            </Box>

                            {/* Bullets */}
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start', width: '100%', maxWidth: '400px', mx: 'auto' }}>
                              {content.bullets.map((bullet, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, width: '100%', textAlign: 'left' }}>
                                  <CheckCircleIcon sx={{ color: '#66B6E5', mt: 0.3, fontSize: 20 }} />
                                  <Typography
                                    sx={{
                                      color: 'rgba(255, 255, 255, 0.8)',
                                      lineHeight: { xs: 1.4, md: 1.7 },
                                      fontSize: { xs: '0.8rem', md: '0.9rem' },
                                    }}
                                  >
                                    {bullet}
                                  </Typography>
                                </Box>
                              ))}
                            </Box>
                          </Box>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default MissionVision;
