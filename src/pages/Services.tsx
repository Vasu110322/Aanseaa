//services
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box, Container, Typography, Stack, Tooltip, useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import { motion, useInView, AnimatePresence, type Variants } from 'framer-motion';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useLocation } from 'react-router-dom';
import { servicesData, technologiesData } from '../data/services';

// ── MUI Icons ─────────────────────────────────────────────────────────────────
import StorageIcon from '@mui/icons-material/Storage';
import CloudIcon from '@mui/icons-material/Cloud';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import SecurityIcon from '@mui/icons-material/Security';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CodeIcon from '@mui/icons-material/Code';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import DnsIcon from '@mui/icons-material/Dns';
import LanIcon from '@mui/icons-material/Lan';
import TerminalIcon from '@mui/icons-material/Terminal';
import SpeedIcon from '@mui/icons-material/Speed';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import TransformIcon from '@mui/icons-material/Transform';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
const FONT = '"Plus Jakarta Sans", sans-serif';

const V = {
  deep: '#007CC4',
  mid: '#66B6E5',
  light: '#89CAF0',
  tagBg: 'rgba(0, 124, 196,0.10)',
  tagBd: 'rgba(102, 182, 229,0.28)',
  glow: 'rgba(0, 124, 196,0.18)',
  glowMd: 'rgba(0, 124, 196,0.35)',
  glowLg: 'rgba(0, 124, 196,0.50)',
};

const ease = [0.16, 1, 0.3, 1] as const;

// ── Icon resolver — covers all 6 exact card headings + fallbacks ─────────────
const getTechIcon = (category?: string): React.ReactElement => {
  if (!category) return <AutoAwesomeIcon />;
  const k = category.toLowerCase();
  // ── Exact matches for the 6 cards ────────────────────────────────────────
  if (k.includes('programming') || k.includes('development framework') || k.includes('framework'))
    return <TerminalIcon />;            // Programming & Development Frameworks
  if (k.includes('cloud') || k.includes('devops') || k.includes('aws') || k.includes('azure'))
    return <CloudIcon />;              // Cloud & DevOps Technologies
  if (k.includes('ai') || k.includes('ml') || k.includes('machine') || k.includes('automation') || k.includes('data &'))
    return <SmartToyIcon />;           // AI, Data & Automation
  if (k.includes('database') || k.includes('backend') || k.includes('sql') || k.includes('db'))
    return <StorageIcon />;            // Database & Backend Technologies
  if (k.includes('agile') || k.includes('project') || k.includes('scrum') || k.includes('management'))
    return <AccountTreeIcon />;        // Agile & Project Tools
  if (k.includes('legacy') || k.includes('low-code') || k.includes('lowcode') || k.includes('moderniz') || k.includes('no-code'))
    return <TransformIcon />;          // Legacy & Low-Code Modernization
  // ── Generic fallbacks ─────────────────────────────────────────────────────
  if (k.includes('mobile') || k.includes('ios') || k.includes('android')) return <PhoneIphoneIcon />;
  if (k.includes('security') || k.includes('auth') || k.includes('cyber')) return <SecurityIcon />;
  if (k.includes('design') || k.includes('ui') || k.includes('ux')) return <DesignServicesIcon />;
  if (k.includes('analytics') || k.includes('bi')) return <AnalyticsIcon />;
  if (k.includes('api') || k.includes('integration')) return <IntegrationInstructionsIcon />;
  if (k.includes('network') || k.includes('infra')) return <LanIcon />;
  if (k.includes('frontend') || k.includes('web') || k.includes('react')) return <CodeIcon />;
  if (k.includes('speed') || k.includes('performance')) return <SpeedIcon />;
  if (k.includes('launch') || k.includes('deploy') || k.includes('release')) return <RocketLaunchIcon />;
  if (k.includes('dns') || k.includes('server') || k.includes('host')) return <DnsIcon />;
  if (k.includes('lan') || k.includes('network')) return <LanIcon />;
  return <AutoAwesomeIcon />;
};

// ── Gradient backgrounds per card index ──────────────────────────────────────
const getCardGradients = (mode: 'light' | 'dark') => {
  if (mode === 'light') {
    return [
      'linear-gradient(160deg, #E5F4FD 0%, #BDE3FB 50%, #9AD6F9 100%)',
      'linear-gradient(160deg, #EBF6FE 0%, #C8E6FA 50%, #A0D3F7 100%)',
      'linear-gradient(160deg, #F2F9FE 0%, #E5F4FD 50%, #9AD6F9 100%)',
      'linear-gradient(160deg, #eff6ff 0%, #dbeafe 50%, #93c5fd 100%)',
      'linear-gradient(160deg, #F4FAFE 0%, #EBF6FE 50%, #9AD6F9 100%)',
      'linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 50%, #7dd3fc 100%)',
    ];
  }
  return [
    'linear-gradient(160deg, #000A1A 0%, #001F3B 50%, #0063A6 100%)',
    'linear-gradient(160deg, #000A1A 0%, #001B33 50%, #005994 100%)',
    'linear-gradient(160deg, #000612 0%, #000B1D 50%, #007CC4 100%)',
    'linear-gradient(160deg, #0a0f1e 0%, #0f2040 50%, #1d4ed8 100%)',
    'linear-gradient(160deg, #000713 0%, #001F3B 50%, #007CC4 100%)',
    'linear-gradient(160deg, #07101a 0%, #0c1f38 50%, #0369a1 100%)',
  ];
};

const getCardAccent = (index: number, mode: 'light' | 'dark') => {
  const darkAccents = [
    '#89CAF0', '#66B6E5', '#66B6E5', '#60a5fa', '#89CAF0', '#38bdf8',
  ];
  const lightAccents = [
    '#007CC4', '#007CC4', '#2693D4', '#2563eb', '#007CC4', '#0284c7',
  ];
  return mode === 'light' ? lightAccents[index % 6] : darkAccents[index % 6];
};

// ── Animation Variants ────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease } }),
};

// ── Scroll-to-Top FAB ─────────────────────────────────────────────────────────
const ScrollToTopFab: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;
    const fn = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const nextShow = window.scrollY > 320;
        setShow((prev) => (prev !== nextShow ? nextShow : prev));
      });
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 30 }}
          transition={{ duration: 0.4, ease }}
          style={{ position: 'fixed', bottom: 28, right: 24, zIndex: 1300 }}
        >
          <Tooltip title="Back to top" placement="left">
            <Box
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              sx={{
                width: 50, height: 50,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                background: `linear-gradient(135deg, ${V.deep}, ${V.mid})`,
                border: `1.5px solid ${V.tagBd}`,
                boxShadow: `0 8px 32px ${V.glow}`,
                transition: 'all 0.3s ease',
                animation: 'fabPulse 2.5s ease-in-out infinite',
                '@keyframes fabPulse': {
                  '0%': { boxShadow: `0 4px 20px ${V.glow}` },
                  '50%': { boxShadow: `0 4px 32px ${V.glowLg}` },
                },
                '&:hover': {
                  transform: 'translateY(-4px) scale(1.1)',
                  boxShadow: `0 0 32px ${V.glowLg}`,
                },
                '&:active': { transform: 'scale(0.92)' },
              }}
            >
              <KeyboardArrowUpIcon sx={{ color: 'text.primary', fontSize: '1.5rem' }} />
            </Box>
          </Tooltip>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const RenderTitleWithGradient: React.FC<{ title: string }> = ({ title }) => {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const words = title.split(' ');
  if (words.length <= 1) return <>{title}</>;
  const lastWord = words[words.length - 1];
  const firstPart = words.slice(0, words.length - 1).join(' ');
  return (
    <>
      {firstPart}{' '}
      <Box
        component="span"
        sx={{
          background: mode === 'light'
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
            '100%': { backgroundPosition: '200%' }
          }
        }}
      >
        {lastWord}
      </Box>
    </>
  );
};

// ── Section Header ────────────────────────────────────────────────────────────
const SectionHeader: React.FC<{ subtitle: string; title: string }> = ({ subtitle, title }) => (
  <Box sx={{ mb: subtitle ? 5 : 3.5 }}>
    {subtitle && (
      <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : V.mid, mb: 1.5 }}>
        {subtitle}
      </Typography>
    )}
    <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '-0.025em', fontSize: { xs: '1.3rem', md: '1.6rem' } }}>
      {title}
    </Typography>
  </Box>
);

// ── SubSection Card ───────────────────────────────────────────────────────────
const SubSectionCard: React.FC<{
  title: string; body: string; bullets?: string[];
  accent: { from: string; to: string }; index: number;
}> = ({ title, body, bullets, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px 0px' });
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} custom={index * 0.05}>
      <Box sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '52px 1fr' },
        gap: { xs: 1.5, sm: 3 },
        p: { xs: '20px', md: '28px 32px' },
        borderRadius: '20px',
        border: '1px solid', borderColor: 'divider',
        backgroundColor: 'background.paper',
        overflow: 'hidden',
        transition: 'all 0.4s ease',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: `0 4px 40px ${V.glow}`,
          '& .sub-num': { color: V.mid, textShadow: `0 0 20px ${V.mid}` },
        },
      }}>
        <Typography className="sub-num" sx={{ fontFamily: FONT, fontSize: '1.5rem', fontWeight: 900, color: 'text.disabled', lineHeight: 1, transition: 'all 0.3s', pt: '2px' }}>
          {num}
        </Typography>
        <Box>
          <Typography variant="h6" sx={{ fontFamily: FONT, fontWeight: 700, fontSize: '1rem', mb: 1.5, color: 'text.primary' }}>{title}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '0.875rem', mb: bullets?.length ? 2 : 0 }}>{body}</Typography>
          {bullets && bullets.length > 0 && (
            <Stack spacing={1} sx={{ mt: 2 }}>
              {bullets.map((b) => (
                <Box key={b} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <Box sx={{ width: 5, height: 5, borderRadius: '50%', mt: '7px', flexShrink: 0, background: V.mid, boxShadow: `0 0 8px ${V.mid}` }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, fontSize: '0.85rem' }}>{b}</Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Box>
      </Box>
    </motion.div>
  );
};

// ── ACCORDION TECH CARD (Accenture-style) ─────────────────────────────────────
const AccordionTechCards: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });
  const theme = useTheme();
  const mode = theme.palette.mode;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
    >
      {/* Desktop: horizontal accordion */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          gap: '4px',
          height: 310,
          borderRadius: '24px',
          overflow: 'hidden',
        }}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {technologiesData.map((tech, i) => {
          const isHovered = hoveredIndex === i;
          const isAnyHovered = hoveredIndex !== null;
          const accent = getCardAccent(i, mode);
          const Icon = getTechIcon(tech.category);

          return (
            <Box
              key={tech.category}
              onMouseEnter={() => setHoveredIndex(i)}
              onClick={() => setHoveredIndex(hoveredIndex === i ? null : i)}
              sx={{
                position: 'relative',
                flex: isHovered ? '0 0 36%' : isAnyHovered ? '0 0 11%' : '1 1 0%',
                transition: 'flex 0.6s cubic-bezier(0.16,1,0.3,1)',
                background: (theme) => getCardGradients(theme.palette.mode)[i % 6],
                borderRadius: i === 0 ? '24px 0 0 24px' : i === technologiesData.length - 1 ? '0 24px 24px 0' : '0',
                cursor: 'pointer',
                overflow: 'hidden',
                minWidth: 0,
              }}
            >
              {/* Top glow edge */}
              <Box sx={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                opacity: isHovered ? 1 : 0.3,
                transition: 'opacity 0.4s',
              }} />

              {/* Radial ambient */}
              <Box sx={{
                position: 'absolute', inset: 0,
                background: `radial-gradient(ellipse at 50% 0%, ${accent}22 0%, transparent 65%)`,
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.5s ease',
              }} />

              {/* Collapsed state: rotated label */}
              <Box sx={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 2,
                opacity: isHovered ? 0 : isAnyHovered ? 1 : 0,
                transition: 'opacity 0.3s ease',
                pointerEvents: 'none',
                '& svg': { fontSize: '1.45rem', color: accent }
              }}>
                {Icon}
              </Box>
              <Box sx={{
                position: 'absolute',
                top: 56,
                bottom: 20,
                left: 0,
                right: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: isHovered ? 0 : isAnyHovered ? 1 : 0,
                transition: 'opacity 0.3s ease',
                pointerEvents: 'none',
                overflow: 'hidden',
              }}>
                <Typography sx={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: mode === 'light' ? '#1F2937' : 'text.secondary',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxHeight: '100%',
                }}>
                  {tech.category}
                </Typography>
              </Box>

              {/* Expanded content */}
              <Box sx={{
                position: 'absolute', inset: 0,
                p: '24px 20px',
                display: 'flex', flexDirection: 'column',
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? 'translateX(0)' : 'translateX(-16px)',
                transition: 'opacity 0.35s ease 0.1s, transform 0.35s ease 0.1s',
                pointerEvents: isHovered ? 'auto' : 'none',
                overflow: 'hidden',
              }}>
                {/* Icon chip */}
                <Box sx={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 44, height: 44, borderRadius: '10px', mb: 2,
                  background: `${accent}18`,
                  border: `1px solid ${accent}44`,
                  '& svg': { fontSize: '1.25rem', color: accent },
                }}>
                  {Icon}
                </Box>

                <Typography sx={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: mode === 'light' ? '#111827' : 'text.primary',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  mb: 1,
                  whiteSpace: 'normal',
                }}>
                  {tech.category}
                </Typography>

                <Typography sx={{
                  fontSize: '0.82rem',
                  color: mode === 'light' ? '#374151' : 'text.secondary',
                  lineHeight: 1.65, mb: 'auto',
                  display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>
                  {tech.description}
                </Typography>
              </Box>

              {/* Default state (no hover at all) */}
              <Box sx={{
                position: 'absolute', inset: 0,
                p: '24px 20px',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                opacity: isAnyHovered ? 0 : 1,
                transition: 'opacity 0.3s ease',
                pointerEvents: 'none',
              }}>
                <Box sx={{ '& svg': { fontSize: '1.45rem', color: accent, mb: 1.5, display: 'block', opacity: 0.9 } }}>{Icon}</Box>
                <Typography sx={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: mode === 'light' ? '#111827' : 'text.primary',
                  lineHeight: 1.25,
                  letterSpacing: '-0.01em',
                }}>
                  {tech.category}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Mobile: vertical stack grid */}
      <Box sx={{
        display: { xs: 'grid', md: 'none' },
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
        gap: 2,
      }}>
        {technologiesData.map((tech, i) => {
          const accent = getCardAccent(i, mode);
          const Icon = getTechIcon(tech.category);
          const isOpen = hoveredIndex === i;

          return (
            <motion.div
              key={tech.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              <Box
                onClick={() => setHoveredIndex(isOpen ? null : i)}
                sx={{
                  p: { xs: '16px 14px', sm: '20px 18px' },
                  borderRadius: '16px',
                  background: (theme) => getCardGradients(theme.palette.mode)[i % 6],
                  border: `1px solid ${isOpen ? accent : `${accent}22`}`,
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: isOpen ? 'auto' : { xs: 72, sm: 84 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer',
                  '&:active': {
                    transform: 'scale(0.98)',
                  },
                }}
              >
                <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg,transparent,${accent},transparent)`, opacity: 0.6 }} />

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                  <Box sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    background: `${accent}18`,
                    border: `1px solid ${accent}44`,
                    flexShrink: 0,
                    '& svg': { fontSize: '1.15rem', color: accent },
                  }}>
                    {Icon}
                  </Box>
                  <Typography sx={{
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    color: mode === 'light' ? '#111827' : 'text.primary',
                    lineHeight: 1.25,
                  }}>
                    {tech.category}
                  </Typography>
                </Box>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.3, ease }}
                      style={{ overflow: 'hidden' }}
                    >
                      <Typography sx={{
                        fontSize: '0.8rem',
                        color: mode === 'light' ? '#374151' : 'text.secondary',
                        lineHeight: 1.6,
                      }}>
                        {tech.description}
                      </Typography>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Box>
            </motion.div>
          );
        })}
      </Box>
    </motion.div>
  );
};


// ── Service Details Panel (Shared between Desktop view and Mobile Accordion) ────
const ServiceDetailsPane: React.FC<{ service: typeof servicesData[0] }> = ({ service }) => {
  return (
    <Box sx={{ width: '100%' }}>
      {/* Hero Card containing both text and bullet highlights in a unified layout */}
      <Box sx={{
        p: { xs: '32px 24px', md: '48px 32px' },
        borderRadius: '32px',
        border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.14)' : 'rgba(102, 182, 229, 0.2)'}`,
        backgroundColor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
        mb: service.subSections ? 5 : 0,
        boxShadow: (theme) => theme.palette.mode === 'light'
          ? `0 1px 0 rgba(255, 255, 255, 0.6) inset, 0 16px 48px -12px rgba(0, 124, 196, 0.12), 0 8px 24px -16px rgba(0, 0, 0, 0.08)`
          : `0 1px 0 rgba(255, 255, 255, 0.1) inset, 0 24px 64px -12px rgba(0, 0, 0, 0.5)`
      }}>
        {/* Glow Effects */}
        <Box sx={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 80% 0%,${V.glowMd},transparent 60%)`, pointerEvents: 'none' }} />
        <Box sx={{ position: 'absolute', top: 0, left: '5%', right: '5%', height: '1px', background: `linear-gradient(90deg,transparent,${V.mid}55,transparent)` }} />

        {/* Card Content Stack */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <Box sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            px: 1.8,
            py: 0.6,
            mb: 3,
            borderRadius: '8px',
            border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0, 99, 166, 0.22)' : 'rgba(102, 182, 229, 0.28)'}`,
            background: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 99, 166, 0.06)' : V.tagBg,
            color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : V.mid,
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase'
          }}>
            {service.badge ?? 'Service'}
          </Box>

          <Typography variant="h2" sx={{ fontWeight: 800, color: 'text.primary', fontSize: { xs: '1.6rem', md: '2.4rem' }, letterSpacing: '-0.04em', mb: 2, lineHeight: 1.15 }}>
            <RenderTitleWithGradient title={service.title} />
          </Typography>

          {service.tagline && (
            <Typography sx={{ fontSize: { xs: '1.05rem', md: '1.15rem' }, color: V.mid, mb: 3.5, fontWeight: 550 }}>
              {service.tagline}
            </Typography>
          )}

          {/* Descriptive text */}
          <Box sx={{ maxWidth: '900px' }}>
            {service.description.split('\n\n').map((para, i) => (
              <Typography key={i} sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.96rem', mb: 2.5 }}>
                {para}
              </Typography>
            ))}
          </Box>

          {/* Interactive Lifecycle Timeline (Nodes along a glowing brand-colored path) */}
          <Box sx={{ mt: 5.5, position: 'relative' }}>
            {/* Connection Line */}
            <Box
              sx={{
                position: 'absolute',
                top: '20px',
                bottom: { xs: '20px', sm: 'auto' },
                left: { xs: '20px', sm: '12.5%' },
                right: { xs: 'auto', sm: '12.5%' },
                height: { xs: 'calc(100% - 40px)', sm: '2px' },
                width: { xs: '2px', sm: 'auto' },
                bgcolor: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)',
                zIndex: 0
              }}
            />

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: { xs: 4, sm: 2 },
                position: 'relative',
                zIndex: 1
              }}
            >
              {service.bullets?.map((bulletText, i) => (
                <Box
                  key={i}
                  sx={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: { xs: 'row', sm: 'column' },
                    alignItems: 'center',
                    textAlign: { xs: 'left', sm: 'center' },
                    gap: 2,
                    width: '100%',
                    '&:hover': {
                      '& .timeline-badge': {
                        background: `linear-gradient(135deg, ${V.deep}, ${V.mid})`,
                        boxShadow: `0 0 16px ${alpha(V.deep, 0.4)}`,
                        borderColor: 'transparent',
                        color: '#FFFFFF',
                        transform: 'scale(1.15)',
                      },
                      '& .bullet-text': {
                        color: 'text.primary',
                      }
                    }
                  }}
                >
                  {/* Number badge */}
                  <Box
                    className="timeline-badge"
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: '2px solid',
                      borderColor: alpha(V.deep, 0.35),
                      bgcolor: 'background.paper',
                      color: V.deep,
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      flexShrink: 0,
                      mb: { sm: 2 }
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </Box>

                  <Typography
                    className="bullet-text"
                    sx={{
                      color: 'text.secondary',
                      fontSize: { xs: '0.88rem', sm: '0.90rem' },
                      fontWeight: 450,
                      lineHeight: 1.45,
                      transition: 'color 0.25s ease',
                      px: { xs: 0, sm: 0.5 },
                      textAlign: { xs: 'left', sm: 'center' },
                      maxWidth: { xs: '100%', sm: '240px' }
                    }}
                  >
                    {bulletText}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Subsections */}
      {service.subSections && (
        <Box sx={{ mb: 2 }}>
          <SectionHeader subtitle="Deep Dive" title="What We Offer" />
          <Stack spacing={2.5}>
            {service.subSections.map((sub, i) => (
              <SubSectionCard key={sub.title} title={sub.title} body={sub.body} bullets={sub.bullets} accent={service.accent} index={i} />
            ))}
          </Stack>
        </Box>
      )}
    </Box>
  );
};



// ── Main Services Page ────────────────────────────────────────────────────────
const Services: React.FC = () => {
  const location = useLocation();
  const serviceKeyFromQuery = useMemo(() => new URLSearchParams(location.search).get('service'), [location.search]);
  const initialSelectedIndex = useMemo(() => {
    if (!serviceKeyFromQuery) return 0;
    const idx = servicesData.findIndex((s) => s.key === serviceKeyFromQuery);
    return idx >= 0 ? idx : 0;
  }, [serviceKeyFromQuery]);

  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const [prevServiceKey, setPrevServiceKey] = useState(serviceKeyFromQuery);

  if (serviceKeyFromQuery !== prevServiceKey) {
    setPrevServiceKey(serviceKeyFromQuery);
    setSelectedIndex(initialSelectedIndex);
  }

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    const sectionEl = document.getElementById('services-section');
    if (sectionEl) {
      const rect = sectionEl.getBoundingClientRect();
      const scrollContainer = document.body;
      const offsetTop = rect.top + scrollContainer.scrollTop - 20;

      // Prevent navbar from opening due to the programmatic scroll
      Reflect.set(window, 'isProgrammaticScroll', true);

      scrollContainer.scrollTo({ top: offsetTop, behavior: 'smooth' });

      setTimeout(() => {
        Reflect.set(window, 'isProgrammaticScroll', false);
      }, 1200);
    }
  };

  // Mobile initial query scroll
  useEffect(() => {
    if (serviceKeyFromQuery && window.innerWidth < 900) {
      // Small timeout to allow content to render
      const timer = setTimeout(() => {
        const el = document.getElementById(`mobile-service-${serviceKeyFromQuery}`);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [serviceKeyFromQuery]);

  return (
    <Box sx={{
      backgroundColor: 'background.default',
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden',
      fontFamily: FONT
    }}>

      {/* ── Scroll to Top FAB ── */}
      <ScrollToTopFab />

      <Box sx={{ position: 'relative', zIndex: 2, pt: { xs: 12, md: 15 }, pb: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg">

          {/* ── HERO ── */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            sx={{ textAlign: 'center', mb: { xs: 12, md: 16 } }}
          >
            <Box
              component={motion.span}
              whileHover={{ scale: 1.05 }}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: { xs: 1.8, sm: 2.5 },
                py: { xs: 0.6, sm: 0.8 },
                mb: { xs: 3.5, sm: 5 },
                borderRadius: '999px',
                border: '1px solid rgba(0, 124, 196, 0.35)',
                backgroundColor: 'rgba(0, 124, 196, 0.12)',
                cursor: 'default',
                transition: 'box-shadow 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
                '&:hover': { boxShadow: '0 0 16px rgba(0, 124, 196,0.25)' },
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                  animation: 'pringRingServices 2s ease-out infinite',
                  '@keyframes pringRingServices': {
                    '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(0, 99, 166, 0.7)' : 'rgba(102, 182, 229, 0.7)'}` },
                    '70%': { boxShadow: '0 0 0 8px rgba(102, 182, 229, 0)' },
                    '100%': { boxShadow: '0 0 0 0px rgba(102, 182, 229, 0)' },
                  }
                }}
              />
              <Typography
                sx={{
                  color: (theme) => theme.palette.mode === 'light' ? '#0063A6' : '#66B6E5',
                  fontSize: { xs: '0.72rem', sm: '0.82rem' },
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontFamily: FONT,
                }}
              >
                Our Services
              </Typography>
            </Box>

            <Typography variant="h1" sx={{ fontFamily: FONT, fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' }, fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.04em', mb: 2, color: 'text.primary' }}>
              What We{' '}
              <Box component="span" sx={{ background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#0063A6,#007CC4,#2693D4)' : 'linear-gradient(120deg,#89CAF0,#66B6E5,#007CC4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%', animation: 'shimmer 5s ease infinite', '@keyframes shimmer': { '0%': { backgroundPosition: '0%' }, '100%': { backgroundPosition: '200%' } } }}>
                Deliver
              </Box>
            </Typography>

            <Typography sx={{ color: 'text.secondary', fontFamily: FONT, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }, maxWidth: 640, mx: 'auto', lineHeight: 1.6 }}>
              Precision Engineered Solutions
            </Typography>
          </Box>

          {/* ── DASHBOARD GRID LAYOUT (Desktop Only) ── */}
          <Box id="services-section" sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: '280px 1fr', gap: 6, alignItems: 'stretch', height: '540px' }}>

            {/* Sidebar Tab Navigation (Flat 1-Column List) */}
            <Box sx={{ display: 'block', height: '100%' }}>
              <Box sx={{
                height: '100%',
                borderRadius: '24px',
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.paper',
                p: 1,
                boxShadow: (theme) => theme.palette.mode === 'light'
                  ? '0 12px 32px -12px rgba(0, 124, 196, 0.12), 0 4px 16px -12px rgba(0, 0, 0, 0.08)'
                  : '0 16px 40px rgba(0, 0, 0, 0.4)',
                display: 'grid',
                gridTemplateColumns: '1fr',
                gridTemplateRows: 'repeat(12, 1fr)',
                gap: 0.3
              }}>
                {servicesData.map((service, index) => {
                  const isActive = selectedIndex === index;
                  const activeColor = V.deep;

                  return (
                    <Box
                      key={service.key}
                      onClick={() => handleSelect(index)}
                      sx={{
                        position: 'relative',
                        px: 1.5,
                        height: '100%',
                        cursor: 'pointer',
                        borderRadius: '10px',
                        background: isActive 
                          ? `linear-gradient(90deg, ${alpha(activeColor, 0.08)}, ${alpha(activeColor, 0.02)})` 
                          : 'transparent',
                        border: '1px solid',
                        borderColor: isActive ? alpha(activeColor, 0.15) : 'transparent',
                        transition: 'all 0.25s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        '&:hover': {
                          background: isActive 
                            ? `linear-gradient(90deg, ${alpha(activeColor, 0.08)}, ${alpha(activeColor, 0.02)})` 
                            : (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.04)' : 'rgba(255, 255, 255, 0.02)',
                          borderColor: isActive ? alpha(activeColor, 0.15) : 'divider',
                          '& .menu-text': {
                            color: 'text.primary'
                          }
                        }
                      }}
                    >
                      {/* Active Glowing Indicator Bar */}
                      {isActive && (
                        <Box
                          component={motion.div}
                          layoutId="sidebar-active-bar"
                          sx={{
                            position: 'absolute',
                            left: 0,
                            top: '20%',
                            bottom: '20%',
                            width: 3,
                            bgcolor: activeColor,
                            borderRadius: '0 3px 3px 0',
                            boxShadow: `0 0 10px ${activeColor}`
                          }}
                        />
                      )}

                      {/* Tiny dot */}
                      <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: isActive ? activeColor : 'text.disabled', transition: 'background-color 0.25s', flexShrink: 0 }} />

                      <Typography
                        className="menu-text"
                        sx={{
                          fontSize: '0.82rem',
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? 'text.primary' : 'text.secondary',
                          transition: 'color 0.25s ease',
                          fontFamily: FONT,
                          lineHeight: 1.25
                        }}
                      >
                        {service.title}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            {/* Desktop Details View (Animate Cross-Fade on tab change with custom scrollbar) */}
            <Box sx={{
              display: 'block',
              height: '100%',
              overflowY: 'auto',
              pr: 1.5,
              '&::-webkit-scrollbar': {
                width: '6px'
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent'
              },
              '&::-webkit-scrollbar-thumb': {
                background: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.15)' : 'rgba(255, 255, 255, 0.1)',
                borderRadius: '999px',
                '&:hover': {
                  background: (theme) => theme.palette.mode === 'light' ? 'rgba(0, 124, 196, 0.3)' : 'rgba(255, 255, 255, 0.2)'
                }
              }
            }}>
              <AnimatePresence mode="wait">
                <Box
                  key={selectedIndex}
                  component={motion.div}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  sx={{ width: '100%' }}
                >
                  {selectedIndex >= 0 && selectedIndex < servicesData.length && (
                    <ServiceDetailsPane service={servicesData[selectedIndex]} />
                  )}
                </Box>
              </AnimatePresence>
            </Box>
          </Box>

          {/* ── MOBILE SCROLLING LAYOUT (Mobile Only) ── */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, flexDirection: 'column', gap: 6 }}>
            {servicesData.map((service) => (
              <Box key={service.key} id={`mobile-service-${service.key}`}>
                <ServiceDetailsPane service={service} />
              </Box>
            ))}
          </Box>

          {/* ── TECHNOLOGIES — ACCORDION ── */}
          <Box sx={{ mt: { xs: 6, md: 8 } }}>
            <SectionHeader subtitle="Expertise" title="Technologies That We Use" />
            <AccordionTechCards />
          </Box>

        </Container>
      </Box>
    </Box>
  );
};

export default Services;