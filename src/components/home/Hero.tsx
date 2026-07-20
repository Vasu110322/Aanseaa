import React, { useRef, useState, useEffect } from 'react';
import { Box, Typography, Container, useTheme } from '@mui/material';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import { Link as RouterLink } from 'react-router-dom';
import AnimatedCounter from './AnimatedCounter';

/* ─── Framer variants ─────────────────────────────────────────────────────── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const itemUp = {
  hidden: { opacity: 0, y: 30, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ─── Premium Custom Background ───────────────────────────────────────────── */
const HeroBackground: React.FC<{ isLightMode: boolean }> = ({ isLightMode }) => {
  const glowColor1 = isLightMode ? 'rgba(6, 182, 212, 0.06)' : 'rgba(6, 182, 212, 0.12)';
  const glowColor2 = isLightMode ? 'rgba(139, 92, 246, 0.04)' : 'rgba(139, 92, 246, 0.12)';

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Glow 1: Cyan/Blue (Left side behind text) */}
      <Box
        sx={{
          position: 'absolute',
          top: '30%',
          left: '35%',
          transform: 'translate(-50%, -50%) translateZ(0)',
          width: { xs: '90vw', md: '75vw' },
          height: { xs: '90vw', md: '75vw' },
          maxHeight: { xs: 350, md: 700 },
          maxWidth: { xs: 350, md: 700 },
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor1} 0%, transparent 70%)`,
          filter: { xs: 'blur(40px)', md: 'blur(100px)' },
          willChange: 'transform',
        }}
      />

      {/* Glow 2: Purple/Indigo (Right side behind text) */}
      <Box
        sx={{
          position: 'absolute',
          top: '40%',
          left: '65%',
          transform: 'translate(-50%, -50%) translateZ(0)',
          width: { xs: '85vw', md: '70vw' },
          height: { xs: '85vw', md: '70vw' },
          maxHeight: { xs: 320, md: 650 },
          maxWidth: { xs: 320, md: 650 },
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor2} 0%, transparent 70%)`,
          filter: { xs: 'blur(35px)', md: 'blur(90px)' },
          willChange: 'transform',
        }}
      />

      {/* Vertical Column Grid Pattern with Faded Edges */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isLightMode
            ? 'linear-gradient(90deg, rgba(0, 124, 196, 0.04) 1px, transparent 1px), repeating-linear-gradient(90deg, rgba(0, 124, 196, 0.015) 0px, rgba(0, 124, 196, 0.015) 60px, transparent 60px, transparent 120px)'
            : 'linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.008) 0px, rgba(255, 255, 255, 0.008) 60px, transparent 60px, transparent 120px)',
          backgroundSize: '60px 100%, 100% 100%',
          opacity: 0.95,
        }}
      />
    </Box>
  );
};

/* ─── Premium Stats Panel ─────────────────────────────────────────────────── */
const SimpleStats: React.FC = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  const stats = [
    { label: 'Active Projects', value: 50, suffix: '+', icon: <WorkRoundedIcon /> },
    { label: 'Industries Covered', value: 15, suffix: '+', icon: <PublicRoundedIcon /> },
    { label: 'Experts', value: 150, suffix: '+', icon: <PeopleRoundedIcon /> },
  ];

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      sx={{
        width: '100%',
        maxWidth: 720,
        mx: 'auto',
        mt: { xs: 3, md: 7 },
        px: { xs: 1.2, sm: 3.5, md: 4 },
        py: { xs: 1, sm: 2 },
        borderRadius: '20px',
        backgroundColor: isLight ? 'rgba(255, 255, 255, 0.45)' : 'rgba(15, 23, 42, 0.3)',
        backdropFilter: 'blur(30px)',
        border: `1.5px solid ${isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(255, 255, 255, 0.05)'}`,
        boxShadow: isLight
          ? '0 15px 35px -10px rgba(0, 124, 196, 0.04)'
          : '0 20px 40px -15px rgba(0, 0, 0, 0.25)',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: { xs: 0.5, sm: 2 },
      }}
    >
      {stats.map((stat, index) => (
        <Box
          key={stat.label}
          component={motion.div}
          whileHover={{ y: -3 }}
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 0.8, sm: 1.75 },
            flex: 1,
            px: { xs: 0.25, sm: 1 },
            borderRight: index === stats.length - 1
              ? 'none'
              : `1px solid ${isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(255, 255, 255, 0.08)'}`
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: { xs: 24, sm: 38 },
              height: { xs: 24, sm: 38 },
              borderRadius: { xs: '6px', sm: '10px' },
              backgroundColor: isLight ? 'rgba(0, 124, 196, 0.06)' : 'rgba(102, 182, 229, 0.08)',
              color: isLight ? '#007CC4' : '#66B6E5',
              flexShrink: 0,
              boxShadow: `0 4px 10px ${isLight ? 'rgba(0, 124, 196, 0.03)' : 'rgba(102, 182, 229, 0.01)'}`,
              transition: 'all 0.3s ease',
            }}
          >
            {React.cloneElement(stat.icon, { sx: { fontSize: { xs: '0.8rem', sm: '1.25rem' } } })}
          </Box>
          <Box sx={{ textAlign: 'left' }}>
            <Typography
              sx={{
                fontSize: { xs: '0.85rem', sm: '1.3rem', md: '1.4rem' },
                fontWeight: 800,
                color: 'text.primary',
                lineHeight: 1.1,
              }}
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '0.48rem', sm: '0.64rem' },
                fontWeight: 700,
                color: 'text.secondary',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                lineHeight: 1.2,
                mt: { xs: 0.1, sm: 0.25 },
              }}
            >
              {stat.label}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

interface PremiumHeroLinkProps {
  to: string;
  label: string;
  isPrimary?: boolean;
}

const PremiumHeroLink: React.FC<PremiumHeroLinkProps> = ({ to, label }) => {
  const [isHovered, setIsHovered] = useState(false);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  return (
    <Box
      component={RouterLink}
      to={to}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        px: { xs: 3.5, sm: 4.5 },
        py: { xs: 1.2, sm: 1.5 },
        borderRadius: '999px',
        fontWeight: 700,
        fontSize: { xs: '0.85rem', sm: '0.95rem' },
        letterSpacing: '0.01em',
        textDecoration: 'none',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        border: '1.5px solid',
        borderColor: isHovered
          ? (isLight ? '#007CC4' : '#66B6E5')
          : (isLight ? 'rgba(0, 99, 166, 0.3)' : 'rgba(102, 182, 229, 0.3)'),
        color: isHovered
          ? (isLight ? '#0063A6' : '#89CAF0')
          : (isLight ? '#007CC4' : '#66B6E5'),
        backgroundColor: isHovered
          ? (isLight ? 'rgba(0, 124, 196, 0.04)' : 'rgba(102, 182, 229, 0.06)')
          : 'transparent',
        '&:hover': {
          transform: 'translateY(-1px)',
        },
        '&:active': {
          transform: 'translateY(1px)',
        }
      }}
    >
      <Box
        component={motion.div}
        whileTap={{ scale: 0.98 }}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Typography
          component="span"
          sx={{
            fontWeight: 700,
            fontSize: { xs: '0.85rem', sm: '0.95rem' },
            letterSpacing: '0.02em',
            userSelect: 'none',
          }}
        >
          {label}
        </Typography>

        <Box
          component={motion.div}
          animate={{
            x: isHovered ? 5 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <ArrowForwardIcon sx={{ fontSize: { xs: '0.95rem', sm: '1.1rem' } }} />
        </Box>
      </Box>
    </Box>
  );
};



/* ─── Main Hero component ─────────────────────────────────────────────────── */
const words = ['a Smarter Future', 'a Secure Enterprise', 'Scalable AI Agents', 'Accelerated Growth'];

export interface HeroProps {
  subheadline?: string;
}

const Hero: React.FC<HeroProps> = ({
  subheadline = 'Beyond Solutions — AANSEAA empowers startups and enterprises with innovative AI-driven digital services that deliver real business outcomes.',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const theme = useTheme();
  const isLightMode = theme.palette.mode === 'light';

  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % words.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: isLightMode
          ? 'linear-gradient(135deg, #EAF5FD 0%, #F5F3FF 100%)'
          : 'linear-gradient(135deg, #030712 0%, #0D1117 100%)',
        minHeight: { xs: 'auto', md: 'clamp(550px, 75vh, 850px)' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        py: { xs: 4, md: 0 },
      }}
    >
      {/* Background gradients/grids */}
      <HeroBackground isLightMode={isLightMode} />

      {/* Content layout */}
      <motion.div style={{ y, opacity, width: '100%', zIndex: 2 }}>
        <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 15 }, pb: { xs: 2, md: 6 } }}>
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            {/* Pill Badge */}
            <motion.div variants={itemUp}>
              <Box
                component={motion.span}
                whileHover={{ scale: 1.02 }}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.2,
                  px: 2.2,
                  py: 0.75,
                  mb: 4,
                  borderRadius: '999px',
                  border: isLightMode ? '1px solid rgba(0, 124, 196, 0.15)' : '1px solid rgba(255, 255, 255, 0.08)',
                  backgroundColor: isLightMode ? 'rgba(0, 124, 196, 0.04)' : 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(12px)',
                  cursor: 'default',
                  transition: 'all 0.3s ease',
                  boxShadow: `0 4px 12px ${isLightMode ? 'rgba(0, 124, 196, 0.04)' : 'rgba(0, 0, 0, 0.15)'}`,
                  '&:hover': {
                    borderColor: isLightMode ? 'rgba(0, 124, 196, 0.3)' : 'rgba(255, 255, 255, 0.15)',
                    boxShadow: isLightMode ? '0 0 16px rgba(0, 124, 196, 0.08)' : '0 0 16px rgba(255, 255, 255, 0.04)',
                  },
                }}
              >
                <AutoAwesomeIcon
                  sx={{
                    fontSize: '0.95rem',
                    color: isLightMode ? '#007CC4' : '#66B6E5',
                  }}
                />
                <Typography
                  sx={{
                    color: isLightMode ? '#0063A6' : '#66B6E5',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  AI-POWERED DIGITAL SOLUTIONS
                </Typography>
              </Box>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemUp}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' },
                  fontWeight: 900,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  mb: 3.5,
                  color: 'text.primary',
                }}
              >
                Building Intelligent Solutions{" "}
                <Box component="br" sx={{ display: { xs: 'none', sm: 'block' } }} />
                <motion.span layout style={{ display: 'inline-block', marginRight: '0.25em' }}>
                  for
                </motion.span>
                <Box
                  component={motion.span}
                  layout
                  sx={{
                    display: 'inline-flex',
                    position: 'relative',
                    justifyContent: 'flex-start',
                  }}
                >
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      layout
                      key={headlineIndex}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      style={{
                        color: isLightMode ? '#0063A6' : '#66B6E5',
                        display: 'inline-block',
                      }}
                    >
                      {words[headlineIndex]}
                    </motion.span>
                  </AnimatePresence>
                </Box>
              </Typography>
            </motion.div>

            {/* Subheadline */}
            <motion.div variants={itemUp}>
              <Typography
                sx={{
                  maxWidth: '650px',
                  fontSize: { xs: '1.02rem', sm: '1.1rem', md: '1.15rem' },
                  lineHeight: 1.65,
                  color: 'text.secondary',
                  mb: 5,
                }}
              >
                {subheadline}
              </Typography>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemUp}>
              <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: { xs: 3, sm: 5 }, mb: 1, justifyContent: 'center', alignItems: 'center' }}>
                <PremiumHeroLink
                  to="/services"
                  label="Explore our Services"
                  isPrimary={false}
                />
              </Box>
            </motion.div>
          </Box>

          {/* Simple Stats Panel */}
          <SimpleStats />
        </Container>
      </motion.div>

      {/* Bottom gradient fade to next section */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '120px',
          zIndex: 1,
          background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export default Hero;
