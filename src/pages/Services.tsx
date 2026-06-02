//services
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box, Container, Typography, Stack, Tooltip, useTheme,
} from '@mui/material';
import { motion, useInView, AnimatePresence, type Variants } from 'framer-motion';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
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

const FONT = '"Inter", "Segoe UI", sans-serif';

const V = {
  deep: '#7c3aed',
  mid: '#a78bfa',
  light: '#c084fc',
  tagBg: 'rgba(124,58,237,0.10)',
  tagBd: 'rgba(167,139,250,0.28)',
  glow: 'rgba(124,58,237,0.18)',
  glowMd: 'rgba(124,58,237,0.35)',
  glowLg: 'rgba(124,58,237,0.50)',
};

const ease = [0.16, 1, 0.3, 1] as const;

// ── Icon resolver — covers all 6 exact card headings + fallbacks ─────────────
const getTechIcon = (category: string): React.ReactElement => {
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
  return <AutoAwesomeIcon />;  // last-resort fallback — never BuildIcon again
};

// ── Gradient backgrounds per card index ──────────────────────────────────────
const getCardGradients = (mode: 'light' | 'dark') => {
  if (mode === 'light') {
    return [
      'linear-gradient(160deg, #f3e8ff 0%, #e9d5ff 50%, #d8b4fe 100%)',
      'linear-gradient(160deg, #e0e7ff 0%, #c7d2fe 50%, #a5b4fc 100%)',
      'linear-gradient(160deg, #faf5ff 0%, #f3e8ff 50%, #d8b4fe 100%)',
      'linear-gradient(160deg, #eff6ff 0%, #dbeafe 50%, #93c5fd 100%)',
      'linear-gradient(160deg, #f5f3ff 0%, #ede9fe 50%, #c4b5fd 100%)',
      'linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 50%, #7dd3fc 100%)',
    ];
  }
  return [
    'linear-gradient(160deg, #1a0533 0%, #3b0764 50%, #6d28d9 100%)',
    'linear-gradient(160deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)',
    'linear-gradient(160deg, #0c0a1e 0%, #1e1035 50%, #7c3aed 100%)',
    'linear-gradient(160deg, #0a0f1e 0%, #0f2040 50%, #1d4ed8 100%)',
    'linear-gradient(160deg, #130a2a 0%, #2e1065 50%, #7c3aed 100%)',
    'linear-gradient(160deg, #07101a 0%, #0c1f38 50%, #0369a1 100%)',
  ];
};

const getCardAccent = (index: number, mode: 'light' | 'dark') => {
  const darkAccents = [
    '#c084fc', '#818cf8', '#a78bfa', '#60a5fa', '#c084fc', '#38bdf8',
  ];
  const lightAccents = [
    '#7c3aed', '#4f46e5', '#8b5cf6', '#2563eb', '#7c3aed', '#0284c7',
  ];
  return mode === 'light' ? lightAccents[index % 6] : darkAccents[index % 6];
};

// ── Animation Variants ────────────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.09, ease } }),
};

const contentReveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.1 } },
};

// ── Scroll-to-Top FAB ─────────────────────────────────────────────────────────
const ScrollToTopFab: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const fn = () => setShow(window.scrollY > 320);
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
                  '0%,100%': { boxShadow: `0 4px 20px ${V.glow}` },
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
        component="em"
        sx={{
          fontStyle: 'italic',
          fontWeight: 400,
          background: mode === 'light'
            ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)'
            : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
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
  <Box sx={{ mb: 5 }}>
    <Typography sx={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: V.mid, mb: 1.5 }}>
      {subtitle}
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '-0.025em', fontSize: { xs: '1.6rem', md: '2rem' } }}>
      {title}
    </Typography>
    <Box sx={{ width: 48, height: 2.5, mt: 2, background: `linear-gradient(90deg,${V.deep},${V.mid},transparent)`, borderRadius: 4 }} />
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
    <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} custom={index * 0.1}>
      <Box sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '52px 1fr' },
        gap: { xs: 1.5, sm: 3 },
        p: { xs: '20px', md: '28px 32px' },
        borderRadius: '20px',
        border: '1px solid', borderColor: 'divider',
        backgroundColor: 'background.paper',
        backdropFilter: 'blur(16px)',
        overflow: 'hidden',
        transition: 'all 0.4s ease',
        '&:hover': {
          borderColor: V.tagBd,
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

// ── Bullet Card ───────────────────────────────────────────────────────────────
const BulletCard: React.FC<{ text: string; index: number }> = ({ text, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: index * 0.07, ease }}>
      <Box sx={{
        p: '18px 22px', borderRadius: '16px',
        border: '1px solid', borderColor: 'divider',
        backgroundColor: 'background.paper',
        display: 'flex', gap: 2, alignItems: 'center',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: V.tagBd,
          background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(167,139,250,0.04))',
          boxShadow: `0 4px 24px ${V.glow}`,
          '& .bullet-dot': { boxShadow: `0 0 16px ${V.mid}` },
        },
      }}>
        <Box className="bullet-dot" sx={{ width: 7, height: 7, borderRadius: '50%', flexShrink: 0, background: `linear-gradient(135deg,${V.mid},${V.light})`, boxShadow: `0 0 8px ${V.mid}`, transition: 'box-shadow 0.3s' }} />
        <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', fontWeight: 500, lineHeight: 1.5 }}>{text}</Typography>
      </Box>
    </motion.div>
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
  const contentRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [sidebarHeight, setSidebarHeight] = useState<number | 'auto'>('auto');

  useEffect(() => { setSelectedIndex(initialSelectedIndex); }, [initialSelectedIndex]);

  useEffect(() => {
    if (!sidebarRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry && window.innerWidth >= 900) {
        setSidebarHeight(entry.target.getBoundingClientRect().height);
      } else {
        setSidebarHeight('auto');
      }
    });
    observer.observe(sidebarRef.current);

    // Also track window resize just in case
    const handleResize = () => {
      if (window.innerWidth < 900) setSidebarHeight('auto');
      else if (sidebarRef.current) setSidebarHeight(sidebarRef.current.getBoundingClientRect().height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.getAttribute('data-index'));
          setSelectedIndex(index);
        }
      });
    }, {
      root: root,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    });

    // Wait a tick for refs to populate
    setTimeout(() => {
      sectionRefs.current.forEach(el => {
        if (el) observer.observe(el);
      });
    }, 100);

    return () => observer.disconnect();
  }, [sidebarHeight]);

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    if (window.innerWidth < 900 && contentRef.current) {
      setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    } else {
      const targetEl = sectionRefs.current[index];
      const container = contentRef.current;
      if (targetEl && container) {
        // Bulletproof scroll calculation relative to the container's current scroll state
        const targetRelativeTop = targetEl.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
        container.scrollTo({ top: targetRelativeTop, behavior: 'smooth' });
      }
    }
  };

  return (
    <Box sx={{
      background: (theme) => `
        radial-gradient(circle at top right, rgba(124, 58, 237, 0.15), transparent 35%),
        radial-gradient(circle at bottom left, rgba(168, 85, 247, 0.08), transparent 30%),
        ${theme.palette.background.default}
      `,
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: FONT
    }}>

      {/* ── Background ── */}
      <Box sx={{ position: 'fixed', width: 800, height: 800, top: -300, left: -250, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,.11) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift1 22s ease-in-out infinite', '@keyframes drift1': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(70px,60px)' } } }} />
      <Box sx={{ position: 'fixed', width: 600, height: 600, bottom: -150, right: -180, borderRadius: '50%', background: 'radial-gradient(circle,rgba(192,132,252,.08) 0%,transparent 70%)', pointerEvents: 'none', zIndex: 0, animation: 'drift2 28s ease-in-out infinite', '@keyframes drift2': { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(-60px,-70px)' } } }} />
      <Box sx={{ position: 'fixed', inset: 0, opacity: 0.018, pointerEvents: 'none', zIndex: 0, backgroundImage: 'linear-gradient(rgba(167,139,250,1) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,1) 1px,transparent 1px)', backgroundSize: '80px 80px' }} />
      <Box sx={{ position: 'fixed', inset: 0, opacity: 0.03, pointerEvents: 'none', zIndex: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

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
                border: '1px solid rgba(124, 58, 237, 0.35)',
                backgroundColor: 'rgba(124, 58, 237, 0.1)',
                backdropFilter: 'blur(8px)',
                cursor: 'default',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                '&:hover': { boxShadow: '0 0 16px rgba(124,58,237,0.25)' },
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? '#5b21b6' : '#a78bfa',
                  animation: 'pringRingServices 2s ease-out infinite',
                  '@keyframes pringRingServices': {
                    '0%': { boxShadow: (theme) => `0 0 0 0px ${theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.7)' : 'rgba(167, 139, 250, 0.7)'}` },
                    '70%': { boxShadow: '0 0 0 8px rgba(167, 139, 250, 0)' },
                    '100%': { boxShadow: '0 0 0 0px rgba(167, 139, 250, 0)' },
                  }
                }}
              />
              <Typography
                sx={{
                  color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : '#a78bfa',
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

            <Typography variant="h1" sx={{ fontFamily: FONT, fontSize: { xs: '2rem', sm: '2.8rem', md: '3.8rem', lg: '4.2rem' }, fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.04em', mb: 2, color: 'text.primary' }}>
              What We{' '}
              <Box component="em" sx={{ fontStyle: 'italic', fontWeight: 400, background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%', animation: 'shimmer 5s ease infinite', '@keyframes shimmer': { '0%': { backgroundPosition: '0%' }, '100%': { backgroundPosition: '200%' } } }}>
                Deliver
              </Box>
            </Typography>

            <Typography sx={{ color: 'text.secondary', fontFamily: FONT, fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }, maxWidth: 640, mx: 'auto', fontWeight: 400, lineHeight: 1.6 }}>
              Precision Engineered Solutions
            </Typography>
          </Box>

          {/* ── TWO-COLUMN LAYOUT ── */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '260px 1fr' }, gap: { xs: 8, md: 10 }, alignItems: 'start' }}>

            {/* Sidebar */}
            <Box ref={sidebarRef} sx={{ position: { md: 'sticky' }, top: 100, height: 'fit-content' }}>
              <SectionHeader subtitle="Explore" title="Navigate" />
              <Box sx={{
                borderRadius: '22px',
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.paper',
                backdropFilter: 'blur(16px)',
                boxShadow: (theme) => theme.palette.mode === 'light'
                  ? '0 12px 32px -12px rgba(124, 58, 237, 0.12), 0 4px 16px -12px rgba(0, 0, 0, 0.08)'
                  : '0 16px 40px rgba(0, 0, 0, 0.4)'
              }}>
                {servicesData.map((service, index) => {
                  const isActive = selectedIndex === index;
                  return (
                    <Box key={service.key} onClick={() => handleSelect(index)} sx={{ position: 'relative', px: 2.5, py: 2.2, cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.04)', background: isActive ? 'linear-gradient(90deg,rgba(124,58,237,0.14),rgba(124,58,237,0.04))' : 'transparent', transition: 'all 0.3s', '&:last-child': { borderBottom: 'none' }, '&:hover': { background: isActive ? 'linear-gradient(90deg,rgba(124,58,237,0.14),rgba(124,58,237,0.04))' : 'rgba(255,255,255,0.04)' } }}>
                      {isActive && <Box component={motion.div} layoutId="sidebar-bar" sx={{ position: 'absolute', left: 0, top: '15%', bottom: '15%', width: 3, background: `linear-gradient(180deg,${V.mid},${V.deep})`, borderRadius: '0 3px 3px 0', boxShadow: `0 0 12px ${V.mid}` }} />}
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography sx={{ fontSize: '0.855rem', fontWeight: isActive ? 700 : 400, color: isActive ? 'text.primary' : 'text.secondary', transition: 'color 0.2s', lineHeight: 1.4 }}>{service.title}</Typography>
                        {isActive && <ArrowForwardIosIcon sx={{ fontSize: 9, color: V.mid }} />}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>

            {/* Content */}
            <Box
              ref={contentRef}
              sx={{
                scrollMarginTop: '100px',
                height: { md: sidebarHeight },
                overflowY: { md: 'auto' },
                overscrollBehavior: 'contain',
                scrollBehavior: 'smooth',
                pr: { md: 2 },
                pb: { md: 2 },
                '&::-webkit-scrollbar': { width: '6px' },
                '&::-webkit-scrollbar-track': { background: 'transparent' },
                '&::-webkit-scrollbar-thumb': { backgroundColor: 'divider', borderRadius: '10px' },
                '&::-webkit-scrollbar-thumb:hover': { backgroundColor: 'action.hover' },
              }}
            >
              <Stack spacing={12} sx={{ pb: 12 }}>
                {servicesData.map((service, index) => (
                  <Box
                    key={service.key}
                    ref={el => { sectionRefs.current[index] = el as HTMLDivElement | null; }}
                    data-index={index}
                    sx={{ position: 'relative' }}
                  >
                    <motion.div initial="hidden" animate="visible" variants={contentReveal}>
                      {/* Hero Card */}
                      <Box sx={{
                        p: { xs: '32px 28px', md: '52px 48px' },
                        borderRadius: '28px',
                        border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.16)' : 'rgba(167, 139, 250, 0.24)'}`,
                        backgroundColor: 'background.paper',
                        backdropFilter: 'blur(24px)',
                        position: 'relative',
                        overflow: 'hidden',
                        mb: 7,
                        boxShadow: (theme) => theme.palette.mode === 'light'
                          ? `0 1px 0 rgba(255, 255, 255, 0.6) inset, 0 16px 48px -12px rgba(124, 58, 237, 0.12), 0 8px 24px -16px rgba(0, 0, 0, 0.08)`
                          : `0 1px 0 rgba(255, 255, 255, 0.1) inset, 0 24px 64px -12px rgba(0, 0, 0, 0.5)`
                      }}>
                        <Box sx={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 80% 0%,${V.glowMd},transparent 60%)`, pointerEvents: 'none' }} />
                        <Box sx={{ position: 'absolute', top: 0, left: '5%', right: '5%', height: '1px', background: `linear-gradient(90deg,transparent,${V.mid}55,transparent)` }} />
                        <Box sx={{ position: 'relative', zIndex: 1 }}>
                          <Box sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            px: 1.8,
                            py: 0.6,
                            mb: 3.5,
                            borderRadius: '8px',
                            border: (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.22)' : 'rgba(167, 139, 250, 0.28)'}`,
                            background: (theme) => theme.palette.mode === 'light' ? 'rgba(91, 33, 182, 0.06)' : V.tagBg,
                            color: (theme) => theme.palette.mode === 'light' ? '#6d28d9' : V.mid,
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase'
                          }}>
                            {service.badge ?? 'Service'}
                          </Box>
                          <Typography variant="h2" sx={{ fontWeight: 700, color: 'text.primary', fontSize: { xs: '1.9rem', md: '2.8rem' }, letterSpacing: '-0.03em', mb: 2.5, lineHeight: 1.1 }}>
                            <RenderTitleWithGradient title={service.title} />
                          </Typography>
                          {service.tagline && <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, color: V.mid, fontStyle: 'italic', mb: 3.5 }}>{service.tagline}</Typography>}
                          {service.description.split('\n\n').map((para, i) => (
                            <Typography key={i} sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '0.975rem', mb: 2 }}>{para}</Typography>
                          ))}
                        </Box>
                      </Box>

                      {/* Highlights */}
                      <SectionHeader subtitle="Deliverables" title="Key Highlights" />
                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 7 }}>
                        {service.bullets?.map((b, i) => <BulletCard key={i} text={b} index={i} />)}
                      </Box>

                      {/* Subsections */}
                      {service.subSections && (
                        <Box sx={{ mb: 6 }}>
                          <SectionHeader subtitle="Deep Dive" title="What We Offer" />
                          <Stack spacing={2.5}>
                            {service.subSections.map((sub, i) => (
                              <SubSectionCard key={sub.title} title={sub.title} body={sub.body} bullets={sub.bullets} accent={service.accent} index={i} />
                            ))}
                          </Stack>
                        </Box>
                      )}
                    </motion.div>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Box>

          {/* ── TECHNOLOGIES — ACCORDION ── */}
          <Box sx={{ mt: { xs: 14, md: 18 } }}>
            <SectionHeader subtitle="Expertise" title="Technologies That We Use" />
            <AccordionTechCards />
          </Box>

        </Container>
      </Box>
    </Box>
  );
};

export default Services;