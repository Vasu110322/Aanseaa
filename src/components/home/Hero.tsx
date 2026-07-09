import React, { useRef } from 'react';
import { Box, Typography, Button, Container, useTheme } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';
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
  visible: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};
const itemUp = {
  hidden: { opacity: 0, y: 50, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ─── Premium Custom Background ───────────────────────────────────────────── */
const HeroBackground: React.FC<{ isLightMode: boolean }> = ({ isLightMode }) => {
  const glowColor = isLightMode ? 'rgba(193, 158, 90, 0.04)' : 'rgba(193, 158, 90, 0.08)';

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: `radial-gradient(circle 800px at 50% -100px, ${glowColor}, transparent 80%)`,
      }}
    />
  );
};

/* ─── Simp Stats Panel ─────────────────────────────────────────────────── */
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
      sx={{
        width: '100%',
        maxWidth: 860,
        mx: 'auto',
        mt: { xs: 6, md: 9 },
        px: { xs: 2, sm: 4, md: 5 },
        py: { xs: 2.5, sm: 3 },
        borderRadius: '24px',
        backgroundColor: isLight ? 'rgba(255, 255, 255, 0.4)' : 'rgba(30, 41, 59, 0.35)',
        backdropFilter: 'blur(24px)',
        border: `1px solid ${isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(255, 255, 255, 0.05)'}`,
        boxShadow: isLight
          ? '0 12px 30px -10px rgba(0, 124, 196, 0.04)'
          : '0 20px 40px -15px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: { xs: 1.5, sm: 3 },
      }}
    >
      {stats.map((stat, index) => (
        <Box
          key={stat.label}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 0.75, sm: 2 },
            flex: 1,
            px: { xs: 0.5, sm: 1 },
            borderRight: index === stats.length - 1
              ? 'none'
              : `1px solid ${isLight ? 'rgba(0, 124, 196, 0.08)' : 'rgba(255, 255, 255, 0.06)'}`
          }}
        >
          <Box
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              justifyContent: 'center',
              width: 38,
              height: 38,
              borderRadius: '10px',
              backgroundColor: isLight ? 'rgba(0, 124, 196, 0.06)' : 'rgba(102, 182, 229, 0.08)',
              color: isLight ? '#007CC4' : '#66B6E5',
              flexShrink: 0,
            }}
          >
            {React.cloneElement(stat.icon, { sx: { fontSize: '1.25rem' } })}
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              sx={{
                fontSize: { xs: '1.15rem', sm: '1.35rem', md: '1.5rem' },
                fontWeight: 700,
                color: 'text.primary',
                lineHeight: 1.15,
              }}
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '0.62rem', sm: '0.72rem' },
                fontWeight: 600,
                color: 'text.secondary',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                lineHeight: 1.25,
                mt: 0.25,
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

/* ─── Main Hero component ─────────────────────────────────────────────────── */
export interface HeroProps {
  subheadline?: string;
  primaryCtaText?: string;
}

const Hero: React.FC<HeroProps> = ({
  subheadline = 'Beyond Solutions — AANSEAA empowers startups and enterprises with innovative AI-driven digital services that deliver real business outcomes.',
  primaryCtaText = "Let's Talk",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const theme = useTheme();
  const isLightMode = theme.palette.mode === 'light';

  return (
    <Box
      ref={ref}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'transparent',
        minHeight: 'clamp(500px, 65vh, 750px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Premium background radial glow and mask-grid */}
      <HeroBackground isLightMode={isLightMode} />

      {/* Content wrapper with gentle animation */}
      <motion.div style={{ y, opacity, width: '100%' }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pt: { xs: 12, md: 15 }, pb: { xs: 6, md: 9 } }}>
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            sx={{ textAlign: 'center' }}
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
                  mb: 3.5,
                  borderRadius: '999px',
                  border: isLightMode ? '1px solid rgba(0, 124, 196, 0.15)' : '1px solid rgba(255, 255, 255, 0.08)',
                  backgroundColor: isLightMode ? 'rgba(0, 124, 196, 0.04)' : 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(12px)',
                  cursor: 'default',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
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
                    fontWeight: 600,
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
                  fontSize: { xs: '1.9rem', sm: '2.6rem', md: '3.4rem', lg: '4.0rem' },
                  fontWeight: 800,
                  lineHeight: 1.12,
                  letterSpacing: '-0.03em',
                  mb: 3,
                  color: 'text.primary',
                }}
              >
                Building Intelligent Solutions
                <br />
                <Box
                  component="span"
                  sx={{
                    background: isLightMode
                      ? 'linear-gradient(120deg, #0063A6, #007CC4, #2693D4)'
                      : 'linear-gradient(120deg, #89CAF0, #66B6E5, #007CC4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200%',
                    animation: 'shimmer 5s ease infinite',
                    display: 'inline',
                    '@keyframes shimmer': {
                      '0%': { backgroundPosition: '0%' },
                      '100%': { backgroundPosition: '200%' },
                    },
                  }}
                >
                  for a Smarter Future
                </Box>
              </Typography>
            </motion.div>

            {/* Subheadline */}
            <motion.div variants={itemUp}>
              <Typography
                sx={{
                  maxWidth: '620px',
                  mx: 'auto',
                  fontSize: { xs: '0.95rem', sm: '1.05rem', md: '1.1rem' },
                  lineHeight: 1.6,
                  color: 'text.secondary',
                  mb: 4.5,
                }}
              >
                {subheadline}
              </Typography>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemUp}>
              <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', justifyContent: 'center', gap: 1.5, mb: 1 }}>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: '1.1rem', display: { xs: 'none', sm: 'inline-flex' } }} />}
                  sx={{
                    flex: 'none',
                    width: { xs: 145, sm: 200 },
                    height: { xs: 44, sm: 54 },
                    borderRadius: '999px',
                    fontSize: { xs: '0.8rem', sm: '0.95rem' },
                    fontWeight: 700,
                    backgroundColor: '#007CC4',
                    color: '#FFFFFF',
                    boxShadow: '0 4px 14px rgba(0, 124, 196, 0.25)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxSizing: 'border-box',
                    whiteSpace: 'nowrap',
                    px: { xs: 1, sm: 3 },
                    '&:hover': {
                      backgroundColor: '#0063A6',
                      boxShadow: '0 6px 20px rgba(0, 124, 196, 0.4)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  {primaryCtaText}
                </Button>
                <Button
                  component={RouterLink}
                  to="/services"
                  variant="outlined"
                  size="large"
                  sx={{
                    flex: 'none',
                    width: { xs: 145, sm: 200 },
                    height: { xs: 44, sm: 54 },
                    borderRadius: '999px',
                    fontSize: { xs: '0.8rem', sm: '0.95rem' },
                    fontWeight: 600,
                    borderColor: isLightMode ? 'rgba(0, 124, 196, 0.25)' : 'rgba(255, 255, 255, 0.12)',
                    color: isLightMode ? '#007CC4' : '#FFFFFF',
                    backgroundColor: 'transparent',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxSizing: 'border-box',
                    whiteSpace: 'nowrap',
                    px: { xs: 1, sm: 3 },
                    '&:hover': {
                      borderColor: isLightMode ? '#007CC4' : 'rgba(255, 255, 255, 0.3)',
                      backgroundColor: isLightMode ? 'rgba(0, 124, 196, 0.04)' : 'rgba(255, 255, 255, 0.04)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                >
                  Explore our work
                </Button>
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
          height: '150px',
          zIndex: 1,
          background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
};

export default Hero;
