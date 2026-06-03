import React, { useRef, useState, useEffect } from 'react';
import { Box, Typography, Button, Container, useTheme, alpha } from '@mui/material';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ApartmentIcon from '@mui/icons-material/Apartment';
import GroupsIcon from '@mui/icons-material/Groups';
import { Link as RouterLink } from 'react-router-dom';

// Client logos for social proof stack
import accentureLogo from '../assets/clients/Accenture.png';
import wiproLogo from '../assets/clients/wipro.png';
import techMahindraLogo from '../assets/clients/Tech_Mahindra.png';
import paraxelLogo from '../assets/clients/PARAXEL.png';
import powerschoolLogo from '../assets/clients/powerschool.png';

/* ─── Framer variants ─────────────────────────────────────────────────────── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};
const itemUp = {
  hidden: { opacity: 0, y: 50, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};
const itemUpFast = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ─── Noise texture (base64 SVG filter) ──────────────────────────────────── */
const NoiseSvg = () => (
  <svg style={{ position: 'absolute', width: 0, height: 0 }}>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feBlend in="SourceGraphic" mode="multiply" />
    </filter>
  </svg>
);



/* --- Animated Counter for Stats --- */
const AnimatedCounter: React.FC<{ valueStr: string; color: string }> = ({ valueStr, color }) => {
  const numericMatch = valueStr.match(/\d+/);
  const targetNumber = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const suffix = valueStr.replace(/\d+/g, '');

  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: '-20px' });

  useEffect(() => {
    if (inView && targetNumber > 0) {
      let startTime: number;
      const duration = 2000;
      let frameId: number;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * targetNumber));
        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        } else {
          setCount(targetNumber);
        }
      };
      frameId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(frameId);
    } else if (targetNumber === 0) {
      setCount(0);
    }
  }, [inView, targetNumber]);

  return (
    <Typography ref={nodeRef} sx={{ fontSize: '1.8rem', fontWeight: 800, color, lineHeight: 1 }}>
      {count}{suffix}
    </Typography>
  );
};

/* ─── Floating dashboard card preview ────────────────────────────────────── */
const FloatingPreview: React.FC = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  // Dynamic Theme Colors for premium glassmorphic dashboard
  const panelBg = isLight ? 'rgba(255, 255, 255, 0.72)' : 'rgba(15, 23, 42, 0.80)';
  const panelBorder = isLight ? 'rgba(124, 58, 237, 0.14)' : 'rgba(255, 255, 255, 0.08)';
  const panelShadow = isLight
    ? '0 40px 120px rgba(124, 58, 237, 0.08), 0 0 0 1px rgba(124, 58, 237, 0.04)'
    : '0 40px 120px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.04)';

  const chromeBorder = isLight ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255, 255, 255, 0.06)';
  const addressBg = isLight ? 'rgba(124, 58, 237, 0.05)' : 'rgba(255, 255, 255, 0.04)';
  const addressBorder = isLight ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255, 255, 255, 0.06)';
  const addressText = isLight ? 'rgba(124, 58, 237, 0.6)' : 'rgba(255, 255, 255, 0.3)';

  const cardBg = isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.05)';
  const cardBorder = isLight ? 'rgba(124, 58, 237, 0.08)' : 'rgba(255, 255, 255, 0.08)';
  const labelColor = isLight ? '#666666' : 'rgba(255, 255, 255, 0.6)';
  const valueColor = isLight ? '#111827' : '#ffffff';

  // Use a darker, high-contrast bar color in light mode so chart bars remain visible
  // and keep a softer purple tint for dark mode.
  // For light mode we use a subtle gray-purple gradient to match the brand while ensuring contrast.
  const chartBarBg = isLight
    ? 'linear-gradient(to top, rgba(17,24,39,0.88), rgba(55,65,81,0.78))'
    : 'rgba(167, 139, 250, 0.35)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
      style={{ width: '100%' }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 900,
          mx: 'auto',
          mt: { xs: 4, md: 7 },
          borderRadius: '24px',
          border: `1px solid ${panelBorder}`,
          backgroundColor: panelBg,
          backdropFilter: 'blur(20px)',
          overflow: 'hidden',
          boxShadow: panelShadow,
          position: 'relative',
        }}
      >
        {/* Window chrome */}
        <Box sx={{ px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 1, borderBottom: `1px solid ${chromeBorder}` }}>
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <Box key={c} sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: c }} />
          ))}
          <Box sx={{ flex: 1, mx: 2, height: 28, borderRadius: 99, backgroundColor: addressBg, border: `1px solid ${addressBorder}`, display: 'flex', alignItems: 'center', px: 2 }}>
            <Typography sx={{ fontSize: '0.72rem', color: addressText }}>aanseaa.com/dashboard</Typography>
          </Box>
        </Box>

        {/* Dashboard content */}
        <Box sx={{ p: { xs: 2.5, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 2 }}>
          {/* Stat cards */}
          {[
            { label: 'Active Projects', value: '112', change: '+25%', color: '#7C3AED', Icon: RocketLaunchIcon },
            { label: 'Industries Covered', value: '15+', change: '+10%', color: '#7C3AED', Icon: ApartmentIcon },
            { label: 'Expert', value: '150', change: '+17%', color: '#8B5CF6', Icon: GroupsIcon },
          ].map((stat) => {
            const IconComponent = stat.Icon;
            return (
              <Box key={stat.label} sx={{
                p: 2.5, borderRadius: '16px', backgroundColor: cardBg,
                border: `1px solid ${cardBorder}`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 12px 24px rgba(0,0,0,0.4)' : '0 12px 24px rgba(0,0,0,0.06)',
                }
              }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                  <Typography sx={{ fontSize: '0.75rem', color: labelColor, fontWeight: 500 }}>{stat.label}</Typography>
                  <Box sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: alpha(stat.color, 0.12),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: stat.color,
                  }}>
                    <IconComponent sx={{ fontSize: '1.1rem' }} />
                  </Box>
                </Box>
                <AnimatedCounter valueStr={stat.value} color={valueColor} />
                <Typography sx={{ fontSize: '0.75rem', color: stat.color, mt: 0.5, fontWeight: 600 }}>{stat.change} this month</Typography>
              </Box>
            );
          })}
        </Box>

        {/* Chart area */}
        <Box sx={{ px: { xs: 2.5, md: 4 }, pb: { xs: 2.5, md: 4 } }}>
          <Box sx={{ borderRadius: '16px', backgroundColor: cardBg, border: `1px solid ${cardBorder}`, p: 3, height: 140, position: 'relative', overflow: 'hidden' }}>
            <Typography sx={{ fontSize: '0.75rem', color: labelColor, mb: 2 }}>Performance Overview</Typography>
            {/* Simulated chart bars */}
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 80, position: 'absolute', bottom: 20, left: 24, right: 24 }}>
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <Box key={i} sx={{
                  flex: 1, height: `${h}%`, borderRadius: '4px 4px 0 0',
                  background: i === 10 ? 'linear-gradient(to top, #7C3AED, #a78bfa)' : chartBarBg,
                  transition: 'all 0.3s ease',
                }} />
              ))}
            </Box>
          </Box>
        </Box>

        {/* Gradient bottom fade */}
        <Box sx={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
          background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
          pointerEvents: 'none',
        }} />
      </Box>
    </motion.div>
  );
};

const AnimatedHeroBackground: React.FC<{ isLightMode: boolean }> = ({ isLightMode }) => {
  const gridLine = isLightMode ? 'rgba(15,23,42,0.09)' : 'rgba(255,255,255,0.08)';
  const veil = isLightMode
    ? 'linear-gradient(180deg, rgba(255,255,255,0.48), rgba(255,255,255,0.18) 46%, rgba(255,255,255,0.45))'
    : 'linear-gradient(180deg, rgba(0,0,0,0.62), rgba(0,0,0,0.34) 48%, rgba(0,0,0,0.76))';

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(${gridLine} 1px, transparent 1px),
          linear-gradient(90deg, ${gridLine} 1px, transparent 1px)
        `,
        backgroundSize: { xs: '44px 44px', md: '64px 64px' },
        animation: 'heroGridDrift 22s linear infinite',
        '@keyframes heroGridDrift': {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '64px 64px, 64px 64px' },
        },
        '@keyframes heroRibbonFlow': {
          '0%': { transform: 'translate3d(-6%, 0, 0) scaleX(1.04)' },
          '50%': { transform: 'translate3d(6%, -2%, 0) scaleX(1.08)' },
          '100%': { transform: 'translate3d(-6%, 0, 0) scaleX(1.04)' },
        },
        '@keyframes heroRibbonFlowAlt': {
          '0%': { transform: 'translate3d(5%, 1%, 0) scaleX(1.06)' },
          '50%': { transform: 'translate3d(-7%, -1%, 0) scaleX(1.1)' },
          '100%': { transform: 'translate3d(5%, 1%, 0) scaleX(1.06)' },
        },
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        sx={{
          position: 'absolute',
          inset: { xs: '-6% -44%', md: '-8% -18%' },
          width: { xs: '190%', md: '136%' },
          height: '108%',
          opacity: isLightMode ? 0.85 : 0.44,
        }}
      >
        <defs>
          <linearGradient id="heroRibbonPurple" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.08" />
            <stop offset="35%" stopColor="#A855F7" stopOpacity="0.9" />
            <stop offset="72%" stopColor="#5B7CFA" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id="heroRibbonBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
            <stop offset="34%" stopColor="#6D28D9" stopOpacity="0.82" />
            <stop offset="72%" stopColor="#8B5CF6" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.12" />
          </linearGradient>

          <filter id="heroRibbonBlur" x="-20%" y="-80%" width="140%" height="260%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        <g className="hero-ribbon" style={{ animation: 'heroRibbonFlow 13s ease-in-out infinite' }}>
          <path
            d="M -150 470 C 135 610 360 650 610 420 C 845 205 1030 175 1240 305 C 1385 395 1495 445 1600 430"
            fill="none"
            stroke="url(#heroRibbonPurple)"
            strokeWidth="76"
            strokeLinecap="round"
            filter="url(#heroRibbonBlur)"
          />
          <path
            d="M -150 470 C 135 610 360 650 610 420 C 845 205 1030 175 1240 305 C 1385 395 1495 445 1600 430"
            fill="none"
            stroke="url(#heroRibbonPurple)"
            strokeWidth="42"
            strokeLinecap="round"
          />
        </g>

        <g className="hero-ribbon" style={{ animation: 'heroRibbonFlowAlt 15s ease-in-out infinite' }}>
          <path
            d="M -155 285 C 155 175 375 125 620 345 C 855 555 1035 610 1250 470 C 1400 372 1505 320 1605 330"
            fill="none"
            stroke="url(#heroRibbonBlue)"
            strokeWidth="76"
            strokeLinecap="round"
            filter="url(#heroRibbonBlur)"
          />
          <path
            d="M -155 285 C 155 175 375 125 620 345 C 855 555 1035 610 1250 470 C 1400 372 1505 320 1605 330"
            fill="none"
            stroke="url(#heroRibbonBlue)"
            strokeWidth="42"
            strokeLinecap="round"
          />
        </g>
      </Box>

      <Box sx={{ position: 'absolute', inset: 0, background: veil }} />
    </Box>
  );
};

/* ─── Main Hero component ─────────────────────────────────────────────────── */
export interface HeroProps {
  headline?: string;
  subheadline?: string;
  primaryCtaText?: string;
}

const Hero: React.FC<HeroProps> = ({
  subheadline = 'Beyond Solutions — AANSEAA empowers startups and enterprises with innovative AI-driven digital services that deliver real business outcomes.',
  primaryCtaText = 'Get Started',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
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
        minHeight: '65vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* SVG noise filter */}
      <NoiseSvg />

      {/* Grain texture overlay */}
      <Box
        sx={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Animated Hero Background */}
      <AnimatedHeroBackground isLightMode={isLightMode} />

      {/* Parallax wrapper */}
      <motion.div style={{ y, opacity, width: '100%' }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pt: { xs: 10, md: 14 }, pb: { xs: 6, md: 10 } }}>
          <Box
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            sx={{ textAlign: 'center' }}
          >
            {/* Badge */}
            <motion.div variants={itemUp}>
              <Box
                component={motion.span}
                whileHover={{ scale: 1.05 }}
                sx={{
                  display: 'inline-flex', alignItems: 'center', gap: 1,
                  px: { xs: 1.8, sm: 2.5 },
                  py: { xs: 0.6, sm: 0.8 },
                  mb: { xs: 2.5, sm: 3.5 },
                  borderRadius: '999px',
                  border: '1px solid rgba(124, 58, 237, 0.35)',
                  backgroundColor: 'rgba(124, 58, 237, 0.1)',
                  backdropFilter: 'blur(8px)',
                  cursor: 'default',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': { boxShadow: '0 0 16px rgba(124,58,237,0.28)' },
                }}
              >
                <AutoAwesomeIcon
                  sx={{
                    fontSize: { xs: '0.9rem', sm: '1.1rem' },
                    color: (theme) => theme.palette.mode === 'light' ? '#5b21b6' : '#a78bfa',
                    animation: 'pulseGlow 2s ease-in-out infinite',
                    '@keyframes pulseGlow': {
                      '0%, 100%': { opacity: 1, transform: 'scale(1)', filter: 'drop-shadow(0 0 4px rgba(167,139,250,0.4))' },
                      '50%': { opacity: 0.6, transform: 'scale(0.95)', filter: 'drop-shadow(0 0 0px rgba(167,139,250,0))' },
                    }
                  }}
                />
                <Typography sx={{
                  color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : '#a78bfa',
                  fontSize: { xs: '0.72rem', sm: '0.82rem' },
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                }}>
                  AI-POWERED DIGITAL SOLUTIONS

                </Typography>
              </Box>
            </motion.div>

            {/* Main headline */}
            <motion.div variants={itemUp}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: '2rem', sm: '2.8rem', md: '3.8rem', lg: '4.2rem' },
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: '-0.04em',
                  mb: 3,
                  color: 'text.primary',
                }}
              >
                Boost your business with
                <br />

                <Box
                  component="em"
                  sx={{
                    fontStyle: 'italic',
                    fontWeight: 400,
                    background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200%',
                    animation: 'shimmer 5s ease infinite',
                    display: 'inline',
                    pr: '0.25em',
                    '@keyframes shimmer': {
                      '0%': { backgroundPosition: '0%' },
                      '100%': { backgroundPosition: '200%' },
                    },
                  }}
                >
                  smart minds today!
                </Box>
              </Typography>
            </motion.div>

            {/* Subheadline */}
            <motion.div variants={itemUp}>
              <Typography
                sx={{
                  maxWidth: '640px',
                  mx: 'auto',
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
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
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 4, py: 1.75,
                    borderRadius: '999px',
                    fontSize: '1rem',
                    fontWeight: 700,
                    backgroundColor: '#7C3AED',
                    boxShadow: '0 0 40px rgba(124,58,237,0.4)',
                    '&:hover': {
                      backgroundColor: '#6D28D9',
                      boxShadow: '0 0 60px rgba(124,58,237,0.6)',
                      transform: 'translateY(-3px)',
                    },
                    transition: 'all 0.3s ease',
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
                    px: 4, py: 1.75,
                    borderRadius: '999px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    borderColor: (theme) => theme.palette.mode === 'light' ? 'rgba(109, 40, 217, 0.25)' : 'rgba(255, 255, 255, 0.15)',
                    color: (theme) => theme.palette.mode === 'light' ? '#4F46E5' : '#FFFFFF',
                    backdropFilter: 'blur(8px)',
                    backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(109, 40, 217, 0.02)' : 'rgba(255, 255, 255, 0.03)',
                    '&:hover': {
                      borderColor: (theme) => theme.palette.mode === 'light' ? '#7C3AED' : 'rgba(255, 255, 255, 0.35)',
                      backgroundColor: (theme) => theme.palette.mode === 'light' ? 'rgba(109, 40, 217, 0.08)' : 'rgba(255, 255, 255, 0.08)',
                      color: (theme) => theme.palette.mode === 'light' ? '#7C3AED' : '#FFFFFF',
                      transform: 'translateY(-3px)',
                      boxShadow: (theme) => theme.palette.mode === 'light' ? '0 8px 20px rgba(109, 40, 217, 0.08)' : 'none',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  See Our Work
                </Button>
              </Box>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={itemUpFast}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 2,
                  px: 2.5,
                  py: 1,
                  borderRadius: '999px',
                  backgroundColor: (theme) => theme.palette.mode === 'light'
                    ? 'rgba(255, 255, 255, 0.65)'
                    : 'rgba(255, 255, 255, 0.03)',
                  border: (theme) => theme.palette.mode === 'light'
                    ? '1px solid rgba(124, 58, 237, 0.12)'
                    : '1px solid rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: (theme) => theme.palette.mode === 'light'
                    ? '0 12px 32px rgba(124, 58, 237, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.4)'
                    : '0 12px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                  mx: 'auto',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: (theme) => theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.25)' : 'rgba(255, 255, 255, 0.12)',
                    boxShadow: (theme) => theme.palette.mode === 'light'
                      ? '0 16px 40px rgba(124, 58, 237, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.4)'
                      : '0 16px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                    transform: 'translateY(-1px)',
                  }
                }}
              >
                {/* Avatar stack */}
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {[
                    { logo: accentureLogo, scale: 1.25, name: 'Accenture' },
                    { logo: wiproLogo, scale: 1.8, name: 'Wipro' },
                    { logo: techMahindraLogo, scale: 0.75, name: 'Tech Mahindra' },
                    { logo: paraxelLogo, scale: 2.0, name: 'PARAXEL' },
                    { logo: powerschoolLogo, scale: 2.0, name: 'PowerSchool' },
                  ].map((client, i) => (
                    <Box
                      key={i}
                      sx={{
                        width: 30,
                        height: 30,
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                        border: (theme) => `1.5px solid ${theme.palette.mode === 'light' ? '#FFFFFF' : '#121216'}`,
                        ml: i === 0 ? 0 : -1.2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                        position: 'relative',
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                        zIndex: 1,
                        '&:hover': {
                          transform: 'scale(1.25) translateY(-2px)',
                          zIndex: 10,
                          boxShadow: '0 8px 16px rgba(0,0,0,0.18)',
                        }
                      }}
                    >
                      <Box
                        component="img"
                        src={client.logo}
                        alt={client.name}
                        sx={{
                          width: `${68 * (client.scale > 1.5 ? 1.1 : client.scale < 1.0 ? 1.3 : 1.0)}%`,
                          height: `${68 * (client.scale > 1.5 ? 1.1 : client.scale < 1.0 ? 1.3 : 1.0)}%`,
                          objectFit: 'contain',
                          filter: client.name === 'Accenture' ? 'brightness(0) saturate(100%) invert(26%) sepia(85%) saturate(2250%) hue-rotate(248deg) brightness(97%) contrast(98%)' : 'none',
                        }}
                      />
                    </Box>
                  ))}
                </Box>
                <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', fontWeight: 555, pr: 0.5, userSelect: 'none' }}>
                  Trusted by <Box component="span" sx={{ color: 'text.primary', fontWeight: 700 }}>50+ businesses</Box> worldwide
                </Typography>
              </Box>
            </motion.div>
          </Box>

          {/* Floating dashboard preview */}
          <FloatingPreview />
        </Container>
      </motion.div>

      {/* Bottom gradient fade to next section */}
      <Box sx={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px', zIndex: 1,
        background: (theme) => `linear-gradient(to top, ${theme.palette.background.default} 0%, transparent 100%)`,
        pointerEvents: 'none',
      }} />
    </Box>
  );
};

export default Hero;
