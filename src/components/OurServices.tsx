import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box, Button, Card, Container, IconButton, Typography,
  useMediaQuery, useTheme,
} from '@mui/material';
import { keyframes } from '@mui/system';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { eyebrowSx } from '../design';

// Mui Icons for services
import CodeIcon from '@mui/icons-material/Code';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import StorageIcon from '@mui/icons-material/Storage';
import RouterIcon from '@mui/icons-material/Router';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CampaignIcon from '@mui/icons-material/Campaign';
import ShieldIcon from '@mui/icons-material/Shield';
import PaletteIcon from '@mui/icons-material/Palette';
import BugReportIcon from '@mui/icons-material/BugReport';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import GroupsIcon from '@mui/icons-material/Groups';

import { servicesData } from '../data/services';

// Helper to map service keys to icons
const getServiceIcon = (key: string) => {
  switch (key) {
    case 'application-development': return CodeIcon;
    case 'mobile-web-development': return PhoneIphoneIcon;
    case 'managed-services': return SettingsSuggestIcon;
    case 'data-services': return StorageIcon;
    case 'iot-development-services': return RouterIcon;
    case 'intelligent-automation-ai-services': return PsychologyIcon;
    case 'digital-marketing-solutions': return CampaignIcon;
    case 'cybersecurity-services': return ShieldIcon;
    case 'ui-ux-design-services': return PaletteIcon;
    case 'qa-automation-services': return BugReportIcon;
    case 'devops-cloud-services': return CloudQueueIcon;
    case 'staff-augmentation': return GroupsIcon;
    default: return CodeIcon;
  }
};

// ─── Constants ───────────────────────────────────────────────────────────────
const INTERVAL_MS = 5200; // ms between auto-advances
const SLIDE_MS = 600;  // ms for the card slide-in animation
const SWIPE_THRESHOLD = 50;   // px delta required to commit a swipe

// ─── Keyframes ───────────────────────────────────────────────────────────────
const progressFill = keyframes`
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
`;

const enterFromRight = keyframes`
  from { opacity: 0; transform: translateX(100px) scale(0.9); }
  to   { opacity: 1; transform: translateX(0) scale(1); }
`;

const enterFromLeft = keyframes`
  from { opacity: 0; transform: translateX(-100px) scale(0.9); }
  to   { opacity: 1; transform: translateX(0) scale(1); }
`;



// ─── Helpers ─────────────────────────────────────────────────────────────────
function wrapIndex(idx: number, total: number) {
  return ((idx % total) + total) % total;
}

function isInteractiveTarget(e: React.PointerEvent) {
  return !!(e.target as HTMLElement).closest('button, a, [role="button"]');
}

// ─── ServiceCard ─────────────────────────────────────────────────────────────
interface ServiceCardProps {
  service: (typeof servicesData)[number];
  isCenter: boolean;
  isSide: boolean;
  onOpen: (key: string) => void;
  onClickSide?: () => void;
}

const ServiceCard = React.memo(({ service, isCenter, isSide, onOpen, onClickSide }: ServiceCardProps) => {
  const open = useCallback(() => {
    if (isSide && onClickSide) {
      onClickSide();
    } else if (!isSide) {
      onOpen(service.key);
    }
  }, [isSide, onOpen, onClickSide, service.key]);
  const openBtn = useCallback((e: React.MouseEvent) => { e.stopPropagation(); onOpen(service.key); }, [onOpen, service.key]);
  const keyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isSide && (e.key === 'Enter' || e.key === ' ')) onOpen(service.key);
  }, [isSide, onOpen, service.key]);

  const Icon = getServiceIcon(service.key);

  return (
    <Card
      component={motion.div}
      role="button"
      tabIndex={isCenter ? 0 : -1}
      onClick={open}
      onKeyDown={keyDown}
      whileTap={{ scale: 0.97, opacity: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      sx={{
        width: { xs: '100%', md: isCenter ? 380 : 340 },
        maxWidth: { xs: '100%', md: 'unset' },
        borderRadius: { xs: 3, md: 5 },
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: isCenter ? 'background.paper' : 'background.default',
        border: '1px solid',
        borderColor: isCenter ? 'rgba(124, 58, 237, 0.35)' : 'divider',
        boxShadow: isCenter ? '0 40px 100px rgba(124, 58, 237, 0.15)' : '0 20px 50px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        cursor: isSide ? 'default' : 'pointer',
        transition: 'all 600ms cubic-bezier(0.16, 1, 0.3, 1)',
        userSelect: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        justifyContent: { xs: 'flex-start', md: 'space-between' },
        '&:hover': isCenter ? {
          borderColor: 'rgba(124, 58, 237, 0.6)',
          transform: 'translateY(-8px)',
          boxShadow: '0 50px 120px rgba(124, 58, 237, 0.22)',
        } : {},
      }}
    >
      {/* Brand Accent Glowing Background */}
      <Box aria-hidden="true" sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(circle at 0% 0%, rgba(124, 58, 237, 0.18), transparent 50%),
          radial-gradient(circle at 100% 100%, rgba(79, 70, 229, 0.18), transparent 50%)
        `,
        opacity: isCenter ? 1 : 0.4,
      }} />

      <Box sx={{
        position: 'relative',
        p: { xs: 2.25, sm: 2.8, md: 3.5 },
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        justifyContent: { xs: 'flex-start', md: 'space-between' },
        flexGrow: 1
      }}>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5, mb: { xs: 2, md: 2.5 } }}>
            {/* Glowing Icon Container with Unified Brand Purple */}
            <Box sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(79, 70, 229, 0.08))',
              border: '1px solid rgba(124, 58, 237, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px rgba(124, 58, 237, 0.08)',
            }}>
              <Icon sx={{ color: '#7C3AED', fontSize: '1.3rem' }} />
            </Box>

            <Typography variant="overline" sx={{
              color: '#7C3AED',
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: 'uppercase',
              backgroundColor: 'rgba(124, 58, 237, 0.12)',
              px: 1.5,
              py: 0.5,
              borderRadius: 1.5,
              fontSize: { xs: '0.58rem', md: '0.62rem' }
            }}>
              {service.badge ?? 'Service'}
            </Typography>
          </Box>

          <Typography variant="h4" sx={{
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            mb: 2,
            color: 'text.primary',
            fontSize: { xs: '1.12rem', sm: '1.2rem', md: '1.4rem' },
            minHeight: { xs: '3.12rem', md: '3.36rem' },
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {service.title}
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 1, md: 1.4 }, mb: { xs: 2, md: 2.5 }, minHeight: { xs: 160, md: 175 } }}>
            {(service.bullets ?? []).slice(0, 4).map((b) => (
              <Box key={b} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <CheckCircleIcon sx={{ mt: 0.25, color: '#7C3AED', fontSize: { xs: '1rem', md: '1.1rem' }, filter: 'drop-shadow(0 0 4px rgba(124, 58, 237, 0.4))' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5, fontSize: { xs: '0.8rem', sm: '0.88rem', md: '0.9rem' }, fontWeight: 500 }}>{b}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Unified Premium SaaS Call-to-Action Button */}
        <Button
          variant="contained"
          onClick={openBtn}
          endIcon={<ArrowForwardIcon />}
          sx={{
            mt: 'auto',
            width: { xs: 'min(100%, 260px)', md: '100%' },
            alignSelf: { xs: 'center', md: 'stretch' },
            borderRadius: 2.5,
            background: isCenter ? 'linear-gradient(135deg, #7C3AED, #4F46E5)' : 'action.hover',
            color: isCenter ? '#ffffff' : 'text.primary',
            py: 1.2,
            border: isCenter ? 'none' : (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
            boxShadow: isCenter ? '0 10px 25px rgba(124, 58, 237, 0.25)' : 'none',
            '&:hover': {
              background: isCenter ? 'linear-gradient(135deg, #8B5CF6, #6366F1)' : 'action.focus',
              border: isCenter ? 'none' : (theme) => `1px solid ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.18)'}`,
              '& .MuiButton-endIcon': { transform: 'translateX(4px)' }
            },
            '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
            textTransform: 'none',
            fontWeight: 700,
            fontSize: { xs: '0.85rem', md: '0.9rem' }
          }}
        >
          Explore Details
        </Button>
      </Box>
    </Card>
  );
});
ServiceCard.displayName = 'ServiceCard';

// ─── OurServices ─────────────────────────────────────────────────────────────
const OurServices: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));
  const cardCount = servicesData.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const [navKey, setNavKey] = useState(0);
  const [navDir, setNavDir] = useState<1 | -1>(1);

  const activeIndexRef = useRef(0);
  useEffect(() => { activeIndexRef.current = activeIndex; }, [activeIndex]);

  const dragStartX = useRef<number | null>(null);
  const dragCurX = useRef<number | null>(null);
  const centerWrapRef = useRef<HTMLDivElement>(null);



  const onOpenService = useCallback(
    (key: string) => navigate(`/services?service=${encodeURIComponent(key)}`),
    [navigate],
  );

  const goTo = useCallback((idx: number, dir: 1 | -1) => {
    setNavDir(dir);
    setNavKey((k) => k + 1);
    setProgressKey((k) => k + 1);
    setActiveIndex(wrapIndex(idx, cardCount));
  }, [cardCount]);

  const next = useCallback(() => goTo(activeIndexRef.current + 1, 1), [goTo]);
  const prev = useCallback(() => goTo(activeIndexRef.current - 1, -1), [goTo]);

  useEffect(() => {
    if (cardCount <= 1 || isPaused) return;
    const id = window.setInterval(() => {
      setNavDir(1);
      setNavKey((k) => k + 1);
      setProgressKey((k) => k + 1);
      setActiveIndex((i) => wrapIndex(i + 1, cardCount));
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [cardCount, isPaused]);

  useEffect(() => {
    if (navKey === 0) return;
    const el = centerWrapRef.current;
    if (!el) return;
    const name = navDir === 1 ? String(enterFromRight) : String(enterFromLeft);
    el.style.animation = 'none';
    void el.offsetHeight;
    el.style.animation = `${name} ${SLIDE_MS}ms cubic-bezier(0.16, 1, 0.3, 1) both`;
  }, [navKey, navDir]);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (isInteractiveTarget(e)) return;
    if (centerWrapRef.current) centerWrapRef.current.style.animation = 'none';
    dragStartX.current = e.clientX;
    dragCurX.current = e.clientX;
    setIsDragging(true);
    setIsPaused(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    dragCurX.current = e.clientX;
    setDragOffset(e.clientX - dragStartX.current);
  }, []);

  const onPointerUp = useCallback(() => {
    if (dragStartX.current === null) return;
    const dx = (dragCurX.current ?? 0) - (dragStartX.current ?? 0);
    dragStartX.current = null;
    dragCurX.current = null;
    setIsDragging(false);
    setDragOffset(0);
    setIsPaused(false);
    if (dx < -SWIPE_THRESHOLD) next();
    else if (dx > SWIPE_THRESHOLD) prev();
  }, [next, prev]);

  const onPointerCancel = useCallback(() => {
    dragStartX.current = null;
    dragCurX.current = null;
    setIsDragging(false);
    setDragOffset(0);
    setIsPaused(false);
  }, []);



  const navBtnSx = {
    backgroundColor: 'rgba(20, 20, 20, 0.6)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: 'white',
    width: 48,
    height: 48,
    transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
    '&:hover': {
      backgroundColor: '#7C3AED',
      borderColor: '#7C3AED',
      transform: 'scale(1.1)',
      boxShadow: '0 10px 20px rgba(124, 58, 237, 0.3)'
    },
    '&:active': { transform: 'scale(0.95)' },
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      sx={{
        py: { xs: 8, md: 13 },
        backgroundColor: 'transparent',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""', position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `
            radial-gradient(circle at 15% 20%, rgba(124, 58, 237, 0.08), transparent 40%),
            radial-gradient(circle at 85% 80%, rgba(33, 150, 243, 0.05), transparent 40%)
          `,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>

        {/* ── Header ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            justifyContent: 'space-between',
            mb: { xs: 4, md: 6 },
            gap: 3
          }}
        >
          <Box sx={{ textAlign: 'left' }}>
            <Typography
              component="span"
              sx={eyebrowSx}
            >
              OUR SERVICES
            </Typography>
            <Typography variant="h2" sx={{
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              maxWidth: 800,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.2rem' },
              pb: 0.5,
              background: (theme) => `linear-gradient(120deg,${theme.palette.text.primary} 40%,${theme.palette.mode === 'light' ? '#7c3aed' : '#c084fc'} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Solutions Designed for the{' '}
              <Box
                component="em"
                sx={{
                  display: 'inline',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  background: (theme) => theme.palette.mode === 'light' ? 'linear-gradient(120deg,#6d28d9,#7c3aed,#8b5cf6)' : 'linear-gradient(120deg,#c084fc,#a78bfa,#7c3aed)',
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

            <Box sx={{ mt: 2.5, display: 'flex', justifyContent: 'flex-start' }}>
              <Box sx={{ height: 3, width: 240, borderRadius: 999, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.08)' }}>
                <Box
                  key={progressKey}
                  sx={{
                    height: '100%', width: '100%', transformOrigin: 'left',
                    background: 'linear-gradient(90deg, #7C3AED, #4F46E5)',
                    animation: `${progressFill} ${INTERVAL_MS}ms linear both`,
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* ── Carousel Section ── */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          sx={{
            position: 'relative',
            borderRadius: '40px',
            overflow: 'visible',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Arrow Button Overlay (Centered Vertically) */}
          {cardCount > 1 && isMdUp && (
            <IconButton
              onClick={prev}
              sx={{
                ...navBtnSx,
                position: 'absolute',
                left: { md: -28, lg: -42 },
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 20,
                width: 52,
                height: 52,
                '&:hover': {
                  ...navBtnSx['&:hover'],
                  transform: 'translateY(-50%) scale(1.1)',
                },
                '&:active': { transform: 'translateY(-50%) scale(0.95)' },
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: '1.8rem' }} />
            </IconButton>
          )}

          {/* Right Arrow Button Overlay (Centered Vertically) */}
          {cardCount > 1 && isMdUp && (
            <IconButton
              onClick={next}
              sx={{
                ...navBtnSx,
                position: 'absolute',
                right: { md: -28, lg: -42 },
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 20,
                width: 52,
                height: 52,
                '&:hover': {
                  ...navBtnSx['&:hover'],
                  transform: 'translateY(-50%) scale(1.1)',
                },
                '&:active': { transform: 'translateY(-50%) scale(0.95)' },
              }}
            >
              <ChevronRightIcon sx={{ fontSize: '1.8rem' }} />
            </IconButton>
          )}
          {/* ── Stage ── */}
          <Box
            sx={{
              position: 'relative', height: { xs: 'auto', md: 500 },
              overflow: 'hidden', touchAction: 'pan-y',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              borderRadius: { xs: '24px', md: '40px' },
              border: '1px solid',
              borderColor: 'divider',
              background: (theme) => theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(10, 10, 10, 0.5)',
              backdropFilter: 'blur(10px)',
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
          >
            {isMdUp && (
              <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '1500px', overflow: 'visible' }}>
                {servicesData.map((service, i) => {
                  let diff = i - activeIndex;
                  if (diff < -cardCount / 2) diff += cardCount;
                  if (diff > cardCount / 2) diff -= cardCount;

                  const isCenter = diff === 0;
                  const isSide = Math.abs(diff) === 1;

                  return (
                    <Box
                      key={service.key}
                      component={motion.div}
                      animate={{
                        x: diff * 340 + dragOffset * 0.65,
                        y: isCenter ? 0 : 25,
                        rotateY: diff * -25,
                        scale: isCenter ? 1 : 0.8,
                        opacity: isCenter ? 1 : (isSide ? 0.35 : 0),
                        filter: isCenter ? 'blur(0px)' : 'blur(4px)',
                        zIndex: 10 - Math.abs(diff),
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 90,
                        damping: 22,
                        mass: 1.2
                      }}
                      sx={{
                        position: 'absolute',
                        pointerEvents: isCenter ? 'auto' : (isSide ? 'auto' : 'none'),
                        willChange: 'transform, opacity, filter',
                      }}
                    >
                      <ServiceCard
                        service={service}
                        isCenter={isCenter}
                        isSide={!isCenter}
                        onOpen={onOpenService}
                        onClickSide={() => goTo(i, diff > 0 ? 1 : -1)}
                      />
                    </Box>
                  );
                })}
              </Box>
            )}

            {!isMdUp && (
              <Box sx={{ position: 'relative' }}>
                <Box sx={{
                  display: 'flex',
                  transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
                  transition: isDragging ? 'none' : `transform ${SLIDE_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                  willChange: 'transform',
                }}>
                  {servicesData.map((service, i) => (
                    <Box key={service.key} sx={{ flex: '0 0 100%', display: 'flex', alignItems: 'stretch', justifyContent: 'center', px: { xs: 1.5, sm: 2 }, pt: 2, pb: 1.5 }}>
                      <ServiceCard service={service} isCenter={i === activeIndex} isSide={false} onOpen={onOpenService} />
                    </Box>
                  ))}
                </Box>

                {cardCount > 1 && (
                  <>
                    <IconButton
                      onClick={prev}
                      sx={{
                        ...navBtnSx,
                        position: 'absolute',
                        left: { xs: 4, sm: 8 },
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 20,
                        width: 40,
                        height: 40,
                        '&:hover': {
                          ...navBtnSx['&:hover'],
                          transform: 'translateY(-50%) scale(1.08)',
                        },
                        '&:active': { transform: 'translateY(-50%) scale(0.95)' },
                      }}
                    >
                      <ChevronLeftIcon sx={{ fontSize: '1.2rem' }} />
                    </IconButton>
                    <IconButton
                      onClick={next}
                      sx={{
                        ...navBtnSx,
                        position: 'absolute',
                        right: { xs: 4, sm: 8 },
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 20,
                        width: 40,
                        height: 40,
                        '&:hover': {
                          ...navBtnSx['&:hover'],
                          transform: 'translateY(-50%) scale(1.08)',
                        },
                        '&:active': { transform: 'translateY(-50%) scale(0.95)' },
                      }}
                    >
                      <ChevronRightIcon sx={{ fontSize: '1.2rem' }} />
                    </IconButton>
                  </>
                )}
              </Box>
            )}

            {/* ── Dot & Mobile Navigation Controls ── */}
            <Box sx={{
              position: { xs: 'relative', md: 'absolute' },
              left: { md: 0 },
              right: { md: 0 },
              bottom: { md: 25 },
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: { xs: 1.25, md: 3 },
              zIndex: 10,
              px: { xs: 1.5, md: 0 },
              pb: { xs: 2, md: 0 },
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: { xs: 0.7, md: 1.2 }, minWidth: 0 }}>
                {servicesData.map((s, i) => (
                  <Box
                    key={s.key}
                    onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
                    sx={{
                      width: { xs: i === activeIndex ? 18 : 6, md: i === activeIndex ? 24 : 8 },
                      height: { xs: 6, md: 8 },
                      borderRadius: 999,
                      backgroundColor: i === activeIndex ? '#7C3AED' : 'rgba(255,255,255,0.2)',
                      transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'pointer',
                      '&:hover': { backgroundColor: i === activeIndex ? '#7C3AED' : 'rgba(255,255,255,0.4)' }
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default OurServices;
